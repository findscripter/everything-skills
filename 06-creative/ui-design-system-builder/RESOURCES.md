# Resources and verification

The bundled Python program is a shortened, modified MIT derivative of [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills), repository ID `1079084637`, commit `40b19f35dbeb989f87fae219f700cbc7af635a61`, tree `836d15670508d6a4cfaac865f9ecdcde4abdfa4a`.

- [Original generator](https://github.com/alirezarezvani/claude-skills/blob/40b19f35dbeb989f87fae219f700cbc7af635a61/product-team/skills/ui-design-system/scripts/design_token_generator.py): Git blob `ddc7f30b25471224ab644832b47bee70d723605a`, SHA-256 `db3632fda4a1c6979262df989ab3a729e29c8f47a1423820e9579e14320b4a67`.
- [MIT license](https://github.com/alirezarezvani/claude-skills/blob/40b19f35dbeb989f87fae219f700cbc7af635a61/LICENSE): retained in `UPSTREAM-LICENSE.txt`, Copyright (c) 2025 Alireza Rezvani.

Changes: validate all CLI inputs; implement every documented export including SCSS; keep primary 500 equal to the supplied color; use explicit 8px spacing multipliers; calculate solid-color contrast pairs instead of always choosing white; remove unused/inconsistent templates. The file is not claimed to be byte-identical to upstream. The resource manifest records the modified bytes.

Python 3 standard library only. Real offline regression runs cover an isolated single-skill copy, three styles, four output formats, rejected inputs and representative token values. No Figma project, font download or full-page accessibility result was tested. This fixed resource snapshot does not certify the historical revision used to adapt the original SKILL.md.
