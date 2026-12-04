#!/usr/bin/env python3
# Copyright (c) 2024-2026, Daily
# SPDX-License-Identifier: BSD-2-Clause
# Adapted by Everything Skills from the pinned Pipecat local and Google examples.
# Changes: OpenAI STT/TTS + Google LLM, explicit live opt-in, no dotenv loading,
# no fixed device index, and a dependency-only preflight. See RESOURCES.md.
"""Local voice pipeline. --check never opens audio devices or calls providers."""
import argparse
import asyncio
import importlib
import json
import os

IMPORTS = {
    'Pipeline': 'pipecat.pipeline.pipeline',
    'PipelineParams': 'pipecat.pipeline.worker',
    'PipelineWorker': 'pipecat.pipeline.worker',
    'ProcessorUnusablePolicy': 'pipecat.pipeline.worker',
    'LLMContext': 'pipecat.processors.aggregators.llm_context',
    'LLMContextAggregatorPair': 'pipecat.processors.aggregators.llm_response_universal',
    'LLMUserAggregatorParams': 'pipecat.processors.aggregators.llm_response_universal',
    'OpenAISTTService': 'pipecat.services.openai.stt',
    'OpenAITTSService': 'pipecat.services.openai.tts',
    'GoogleLLMService': 'pipecat.services.google.llm',
    'SileroVADAnalyzer': 'pipecat.audio.vad.silero',
    'LocalAudioTransport': 'pipecat.transports.local.audio',
    'LocalAudioTransportParams': 'pipecat.transports.local.audio',
    'WorkerRunner': 'pipecat.workers.runner',
}


def dependencies():
    loaded, missing = {}, []
    for symbol, module in IMPORTS.items():
        try:
            loaded[symbol] = getattr(importlib.import_module(module), symbol)
        except (ImportError, AttributeError) as exc:
            missing.append({'module': module, 'symbol': symbol, 'error': type(exc).__name__})
    return loaded, missing


async def run_live(api, args):
    params = dict(audio_in_enabled=True, audio_out_enabled=True,
                  audio_in_sample_rate=16000, audio_out_sample_rate=24000)
    if args.output_device is not None:
        params['output_device_index'] = args.output_device
    transport = api['LocalAudioTransport'](api['LocalAudioTransportParams'](**params))
    stt_cls, tts_cls, llm_cls = (api[k] for k in ('OpenAISTTService', 'OpenAITTSService', 'GoogleLLMService'))
    stt = stt_cls(api_key=os.environ['OPENAI_API_KEY'], settings=stt_cls.Settings(model=args.stt_model))
    tts = tts_cls(api_key=os.environ['OPENAI_API_KEY'], sample_rate=24000,
                  settings=tts_cls.Settings(model=args.tts_model, voice=args.voice))
    llm = llm_cls(api_key=os.environ['GOOGLE_API_KEY'], settings=llm_cls.Settings(
        model=args.llm_model, system_instruction='Respond briefly in plain spoken language.'))
    context = api['LLMContext']()
    user, assistant = api['LLMContextAggregatorPair'](context, user_params=api['LLMUserAggregatorParams'](
        vad_analyzer=api['SileroVADAnalyzer']()))
    pipeline = api['Pipeline']([transport.input(), stt, user, llm, tts, transport.output(), assistant])
    worker = api['PipelineWorker'](pipeline, params=api['PipelineParams'](
        enable_metrics=True, enable_usage_metrics=True),
        processor_unusable_policy=api['ProcessorUnusablePolicy'].END)
    runner = api['WorkerRunner']()
    await runner.add_workers(worker)
    await runner.run()


def main():
    p = argparse.ArgumentParser(description=__doc__)
    mode = p.add_mutually_exclusive_group(required=True)
    mode.add_argument('--check', action='store_true')
    mode.add_argument('--run-live', action='store_true', help='Allow microphone and billable providers')
    p.add_argument('--stt-model')
    p.add_argument('--tts-model')
    p.add_argument('--llm-model')
    p.add_argument('--voice', default='nova')
    p.add_argument('--output-device', type=int)
    a = p.parse_args()
    if a.run_live and not all((a.stt_model, a.tts_model, a.llm_model)):
        p.error('Live mode requires explicit --stt-model, --tts-model and --llm-model')
    loaded, missing = dependencies()
    if a.check:
        print(json.dumps({'imports_available': not missing, 'missing': missing,
                          'live_audio_and_provider_acceptance': 'not_tested'}))
        return 2 if missing else 0
    if missing:
        p.error('Runtime imports unavailable; run --check and install the pinned runtime first')
    if any(not os.environ.get(key) for key in ('OPENAI_API_KEY', 'GOOGLE_API_KEY')):
        p.error('Authorized OPENAI_API_KEY and GOOGLE_API_KEY environment values are required')
    asyncio.run(run_live(loaded, a))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
