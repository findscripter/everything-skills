# Granular OAuth Scopes

> Source: https://developers.zoom.us/docs/integrations/oauth-scopes-granular/


> Everything Skills updated the links in this snapshot. Each operation opens its Zoom API family. Search that page for the operation name. The link title retains the original operation identifier for comparison. Check current scopes before use.

## Conference Room Connector (CRC)


### Account

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get Cisco/Polycom Room Account Setting](https://developers.zoom.us/docs/api/crc/ "operation/getCiscoPolycomRoomAccountSetting") | `crc:read:rooms_account_settings:admin` |
| [Get Cisco/Polycom Room Account Setting](https://developers.zoom.us/docs/api/crc/ma/ "operation/getCiscoPolycomRoomAccountSetting") | `crc:read:rooms_account_settings:master` |
| [Update Cisco/Polycom Room Account Setting](https://developers.zoom.us/docs/api/crc/ "operation/UpdateCiscoPolycomRoomAccountSetting") | `crc:update:rooms_account_settings:admin` |
| [Update Cisco/Polycom Room Account Setting](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateCiscoPolycomRoomAccountSetting") | `crc:update:rooms_account_settings:master` |

### Api Connector

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get an API Connector's private key](https://developers.zoom.us/docs/api/crc/ "operation/GetanAPIConnector'sprivatekey") | `crc:read:apiconnector_private_key:admin` |
| [Get an API Connector's private key](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetanAPIConnector'sprivatekey") | `crc:read:apiconnector_private_key:master` |
| [Get an API Connector](https://developers.zoom.us/docs/api/crc/ "operation/GetAPIConnector") | `crc:read:apiconnector:admin` |
| [Get an API Connector](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetAPIConnector") | `crc:read:apiconnector:master` |
| [List API Connectors](https://developers.zoom.us/docs/api/crc/ "operation/GetListAPIConnectors") | `crc:read:list_apiconnectors:admin` |
| [List API Connectors](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetListAPIConnectors") | `crc:read:list_apiconnectors:master` |
| [Delete an API Connector](https://developers.zoom.us/docs/api/crc/ "operation/DeleteAPIConnector") | `crc:delete:apiconnector:admin` |
| [Delete an API Connector](https://developers.zoom.us/docs/api/crc/ma/ "operation/DeleteAPIConnector") | `crc:delete:apiconnector:master` |
| [Create an API Connector](https://developers.zoom.us/docs/api/crc/ "operation/CreateAPIConnector") | `crc:write:apiconnector:admin` |
| [Create an API Connector](https://developers.zoom.us/docs/api/crc/ma/ "operation/CreateAPIConnector") | `crc:write:apiconnector:master` |
| [Update an API Connector's private key](https://developers.zoom.us/docs/api/crc/ "operation/UpdateAPIConnectorPrivateKey") | `crc:update:apiconnector_private_key:admin` |
| [Update an API Connector's private key](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateAPIConnectorPrivateKey") | `crc:update:apiconnector_private_key:master` |
| [Update an API Connector](https://developers.zoom.us/docs/api/crc/ "operation/UpdateAPIConnector") | `crc:update:apiconnector:admin` |
| [Update an API Connector](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateAPIConnector") | `crc:update:apiconnector:master` |

### Cisco/Polycom Rooms

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a Managed Room](https://developers.zoom.us/docs/api/crc/ "operation/GetaManagedRoom") | `crc:read:room:admin` |
| [Get a Managed Room](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetaManagedRoom") | `crc:read:room:master` |
| [Delete a managed room](https://developers.zoom.us/docs/api/crc/ "operation/Deleteamanagedroom") | `crc:delete:room:admin` |
| [Delete a managed room](https://developers.zoom.us/docs/api/crc/ma/ "operation/Deleteamanagedroom") | `crc:delete:room:master` |
| [List Managed Rooms](https://developers.zoom.us/docs/api/crc/ "operation/ListManagedRooms") | `crc:read:list_rooms:admin` |
| [List Managed Rooms](https://developers.zoom.us/docs/api/crc/ma/ "operation/ListManagedRooms") | `crc:read:list_rooms:master` |
| [Update a Managed Room](https://developers.zoom.us/docs/api/crc/ "operation/UpdateaManagedRoom") | `crc:update:room:admin` |
| [Update a Managed Room](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateaManagedRoom") | `crc:update:room:master` |
| [Create a Managed Room](https://developers.zoom.us/docs/api/crc/ "operation/CreateaManagedRoom") | `crc:write:room:admin` |
| [Create a Managed Room](https://developers.zoom.us/docs/api/crc/ma/ "operation/CreateaManagedRoom") | `crc:write:room:master` |

### Participant

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get participant identifier code](https://developers.zoom.us/docs/api/crc/ "operation/get_participant_identifier_code") | `crc:read:participant_identifier_code:admin`, `crc:read:participant_identifier_code:master` |

### Room Template

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete a room template](https://developers.zoom.us/docs/api/crc/ "operation/Deletearoomtemplate") | `crc:delete:rooms_template:admin` |
| [Delete a room template](https://developers.zoom.us/docs/api/crc/ma/ "operation/Deletearoomtemplate") | `crc:delete:rooms_template:master` |
| [List Room Templates](https://developers.zoom.us/docs/api/crc/ "operation/ListRoomTemplates") | `crc:read:list_rooms_templates:admin` |
| [List Room Templates](https://developers.zoom.us/docs/api/crc/ma/ "operation/ListRoomTemplates") | `crc:read:list_rooms_templates:master` |
| [Get a Room Template](https://developers.zoom.us/docs/api/crc/ "operation/GetaRoomTemplate") | `crc:read:rooms_template:admin` |
| [Get a Room Template](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetaRoomTemplate") | `crc:read:rooms_template:master` |
| [Create a Room Template](https://developers.zoom.us/docs/api/crc/ "operation/CreateaRoomTemplate") | `crc:write:rooms_template:admin` |
| [Create a Room Template](https://developers.zoom.us/docs/api/crc/ma/ "operation/CreateaRoomTemplate") | `crc:write:rooms_template:master` |
| [Update a Room Template](https://developers.zoom.us/docs/api/crc/ "operation/UpdateaRoomTemplate") | `crc:update:rooms_template:admin` |
| [Update a Room Template](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateaRoomTemplate") | `crc:update:rooms_template:master` |

## Contact Center


### Address Books

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create an address book custom field](https://developers.zoom.us/docs/api/contact-center/ "operation/Createacustomfield") | `contact_center:write:address_book_custom_field:admin` |
| [Get an address book](https://developers.zoom.us/docs/api/contact-center/ "operation/getAddressBook") | `contact_center:read:address_book:admin` |
| [Create an address book](https://developers.zoom.us/docs/api/contact-center/ "operation/createAddressBook") | `contact_center:write:address_book:admin` |
| [Get an address book's custom field](https://developers.zoom.us/docs/api/contact-center/ "operation/Getaaddressbookcustomfield") | `contact_center:read:address_book_custom_field:admin` |
| [Update an address book](https://developers.zoom.us/docs/api/contact-center/ "operation/updateAddressBook") | `contact_center:update:address_book:admin` |
| [Get an address book unit](https://developers.zoom.us/docs/api/contact-center/ "operation/getUnit") | `contact_center:read:address_book_unit:admin` |
| [Delete an address book](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteAddressBook") | `contact_center:delete:address_book:admin` |
| [Delete an address book unit](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteUnit") | `contact_center:delete:address_book_unit:admin` |
| [Delete an address book custom field](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteancustomfield") | `contact_center:delete:address_book_custom_field:admin` |
| [List address book units](https://developers.zoom.us/docs/api/contact-center/ "operation/listUnits") | `contact_center:read:list_address_book_units:admin` |
| [Update an address book contact](https://developers.zoom.us/docs/api/contact-center/ "operation/updateContact") | `contact_center:update:address_book_contact:admin` |
| [List an address book's custom fields](https://developers.zoom.us/docs/api/contact-center/ "operation/Listaddressbookcustomfields") | `contact_center:read:address_book_custom_field:admin` |
| [Create an address book contact](https://developers.zoom.us/docs/api/contact-center/ "operation/createContact") | `contact_center:write:address_book_contact:admin` |
| [Update an address book unit](https://developers.zoom.us/docs/api/contact-center/ "operation/updateUnit") | `contact_center:update:address_book_unit:admin` |
| [Create an address book unit](https://developers.zoom.us/docs/api/contact-center/ "operation/createUnit") | `contact_center:write:address_book_unit:admin` |
| [List address book contacts](https://developers.zoom.us/docs/api/contact-center/ "operation/listContacts") | `contact_center:read:list_address_book_contacts:admin` |
| [Get an address book contact](https://developers.zoom.us/docs/api/contact-center/ "operation/getContact") | `contact_center:read:address_book_contact:admin` |
| [List address books](https://developers.zoom.us/docs/api/contact-center/ "operation/listAddressBooks") | `contact_center:read:list_address_books:admin` |
| [Update an address book custom field](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateacustomfield") | `contact_center:update:address_book_custom_field:admin` |
| [Delete an address book contact](https://developers.zoom.us/docs/api/contact-center/ "operation/contactDelete") | `contact_center:delete:address_book_contact:admin` |
| [List a contact's custom fields](https://developers.zoom.us/docs/api/contact-center/ "operation/ListContactCustomFields") | `contact_center:read:address_book_custom_field:admin` |

### Agent Statuses

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a system status](https://developers.zoom.us/docs/api/contact-center/ "operation/getAStatus") | `contact_center:read:system_status:admin` |
| [Create a system status](https://developers.zoom.us/docs/api/contact-center/ "operation/createSystemStatus") | `contact_center:write:system_status:admin` |
| [Update a system status](https://developers.zoom.us/docs/api/contact-center/ "operation/updateSystemStatus") | `contact_center:update:system_status:admin` |
| [Delete a system status](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteSystemStatus") | `contact_center:delete:system_status:admin` |
| [List system statuses](https://developers.zoom.us/docs/api/contact-center/ "operation/listSystemStatus") | `contact_center:read:list_system_statues:admin` |

### Asset Library

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List assets](https://developers.zoom.us/docs/api/contact-center/ "operation/listAssets") | `contact_center:read:asset_library:admin` |
| [Update an asset category](https://developers.zoom.us/docs/api/contact-center/ "operation/updateAnAssetCategory") | `contact_center:write:asset_library:admin` |
| [Create an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/createAnAsset") | `contact_center:write:asset_library:admin` |
| [List asset categories](https://developers.zoom.us/docs/api/contact-center/ "operation/listAssetCategories") | `contact_center:read:asset_library:admin` |
| [Update an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/updateAnAsset") | `contact_center:write:asset_library:admin` |
| [Delete an asset category](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteAnAssetCategory") | `contact_center:delete:asset_library:admin` |
| [Delete an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteAnAsset") | `contact_center:delete:asset_library:admin` |
| [Get an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/getAnAsset") | `contact_center:read:asset_library:admin` |
| [Create an asset category](https://developers.zoom.us/docs/api/contact-center/ "operation/createAnAssetCategory") | `contact_center:write:asset_library:admin` |
| [Duplicate an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/duplicateAnAsset") | `contact_center:write:asset_library:admin` |
| [Delete asset items](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteassetitems") | `contact_center:write:asset_library:admin` |
| [Get an asset category](https://developers.zoom.us/docs/api/contact-center/ "operation/getAnAssetCategory") | `contact_center:read:asset_library:admin` |

### Call Control

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Command control of a user](https://developers.zoom.us/docs/api/contact-center/ "operation/userControl") | `contact_center:write:user_control:admin` |
| [List user's devices](https://developers.zoom.us/docs/api/contact-center/ "operation/Listuserdevices") | `contact_center:read:user_device:admin` |
| [Control an engagement's recording](https://developers.zoom.us/docs/api/contact-center/ "operation/engagementRecordingControl") | `contact_center:update:engagement_recording_control:admin` |

### Campaigns

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create an outbound campaign](https://developers.zoom.us/docs/api/contact-center/ "operation/createOutboundCampaign") | `contact_center:write:outbound_campaign:admin` |
| [List campaign contact list contacts](https://developers.zoom.us/docs/api/contact-center/ "operation/listCampaignContactListContacts") | `contact_center:read:outbound_campaign_contacts:admin` |
| [Get a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/getCampaignContactList") | `contact_center:read:outbound_campaign_contactlist:admin` |
| [Delete an outbound campaign](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteOutboundCampaign") | `contact_center:delete:outbound_campaign:admin` |
| [Create a campaign contact list's contact](https://developers.zoom.us/docs/api/contact-center/ "operation/createCampaignContactListContact") | `contact_center:write:outbound_campaign_contacts:admin` |
| [Update an outbound campaign status](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateanoutboundcampaignstatus") | `contact_center:update:outbound_campaign:admin` |
| [Update a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/updateCampaignContactList") | `contact_center:update:outbound_campaign_contactlist:admin` |
| [Get an outbound campaign](https://developers.zoom.us/docs/api/contact-center/ "operation/getOutboundCampaign") | `contact_center:read:outbound_campaign:admin` |
| [Get a campaign contact list's contact](https://developers.zoom.us/docs/api/contact-center/ "operation/getCampaignContactListContact") | `contact_center:read:outbound_campaign_contacts:admin` |
| [Create a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/createCampaignContactList") | `contact_center:write:outbound_campaign_contactlist:admin` |
| [List campaign contact lists](https://developers.zoom.us/docs/api/contact-center/ "operation/listCampaignContactLists") | `contact_center:read:outbound_campaign_contactlist:admin` |
| [List outbound campaigns](https://developers.zoom.us/docs/api/contact-center/ "operation/listOutboundCampaigns") | `contact_center:read:outbound_campaign:admin` |
| [Update contact on a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/updateCampaignContactListContact") | `contact_center:update:outbound_campaign_contacts:admin` |
| [Remove a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteCampaignContactList") | `contact_center:delete:outbound_campaign_contactlist:admin` |
| [Update an outbound campaign](https://developers.zoom.us/docs/api/contact-center/ "operation/updateOutboundCampaign") | `contact_center:update:outbound_campaign:admin` |
| [Remove campaign contact list's contact](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteCampaigncontactListContact") | `contact_center:delete:outbound_campaign_contacts:admin` |

### Dispositions

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create a disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/createSet") | `contact_center:write:disposition_set:admin` |
| [List disposition sets](https://developers.zoom.us/docs/api/contact-center/ "operation/listSets") | `contact_center:read:list_disposition_sets:admin` |
| [Get a disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/getSet") | `contact_center:read:disposition_set:admin` |
| [Create a disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/createDisposition") | `contact_center:write:disposition:admin` |
| [Delete a disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteDisposition") | `contact_center:delete:disposition:admin` |
| [Update a disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/updateSet") | `contact_center:update:disposition_set:admin` |
| [List dispositions](https://developers.zoom.us/docs/api/contact-center/ "operation/listDispositions") | `contact_center:read:list_dispositions:admin` |
| [Delete a disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteSet") | `contact_center:delete:disposition_set:admin` |
| [Update a disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/updateDisposition") | `contact_center:update:disposition:admin` |
| [Get a disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/getDisposition") | `contact_center:read:disposition:admin` |

### Engagements

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Poll an engagement recording's status](https://developers.zoom.us/docs/api/contact-center/ "operation/EngagementRecordingStatus") | `contact_center:read:engagement_recording_status:admin` |
| [Update an engagement](https://developers.zoom.us/docs/api/contact-center/ "operation/updateEngagement") | `contact_center:update:engagement:admin` |
| [Get an engagement's events](https://developers.zoom.us/docs/api/contact-center/ "operation/getEngagementEvents") | `contact_center:read:engagement:admin` |
| [Start an engagement](https://developers.zoom.us/docs/api/contact-center/ "operation/Startworkitemengagement") | `contact_center:write:engagement:admin` |
| [List engagements](https://developers.zoom.us/docs/api/contact-center/ "operation/listEngagements") | `contact_center:read:list_engagements:admin` |
| [Get an engagement's survey](https://developers.zoom.us/docs/api/contact-center/ "operation/getEngagementSurvey") | `contact_center:read:engagement:admin` |
| [Get an engagement](https://developers.zoom.us/docs/api/contact-center/ "operation/getEngagement") | `contact_center:read:engagement:admin` |
| [Get an engagement's attachments](https://developers.zoom.us/docs/api/contact-center/ "operation/ListAttachments") | `contact_center:read:attachment:admin` |

### Flows

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Import a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/ImportFlow") | `contact_center:write:flow:admin` |
| [Remove flow entry points](https://developers.zoom.us/docs/api/contact-center/ "operation/RemoveFlowEntryPoints") | `contact_center:delete:flow:admin` |
| [List flows](https://developers.zoom.us/docs/api/contact-center/ "operation/listFlows") | `contact_center:read:list_flows:admin` |
| [List flow's entry points](https://developers.zoom.us/docs/api/contact-center/ "operation/ListFlowEntryPoints") | `contact_center:read:flow:admin` |
| [List entry points](https://developers.zoom.us/docs/api/contact-center/ "operation/ListentryPoints") | `contact_center:read:flow:admin` |
| [Add flow entry points](https://developers.zoom.us/docs/api/contact-center/ "operation/AddFlowEntryPoints") | `contact_center:write:flow:admin` |
| [Edit a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/EditFlow") | `contact_center:update:flow:admin` |
| [Get a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/getAFlow") | `contact_center:read:flow:admin` |
| [Delete a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/DeleteFlow") | `contact_center:delete:flow:admin` |
| [Publish a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/PublishFlow") | `contact_center:update:flow:admin` |
| [Export a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/ExportFlow") | `contact_center:read:flow:admin` |

### Inboxes

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create an inbox](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxCreate") | `contact_center:write:inbox:admin` |
| [List an account's inbox messages](https://developers.zoom.us/docs/api/contact-center/ "operation/listInboxesMessages") | `contact_center:read:inbox_messages:admin` |
| [Unassign inbox access users](https://developers.zoom.us/docs/api/contact-center/ "operation/unassignInboxUsers") | `contact_center:delete:inbox_user:admin` |
| [Update an inbox](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxUpdate") | `contact_center:update:inbox:admin` |
| [Delete inboxes](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxesDelete") | `contact_center:delete:inbox:admin` |
| [Remove inbox access queues](https://developers.zoom.us/docs/api/contact-center/ "operation/unassignInboxQueues") | `contact_center:delete:inbox_queue:admin` |
| [Delete an inbox's messages](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxMessagesDelete") | `contact_center:delete:inbox_messages:admin` |
| [Get inbox email notification list](https://developers.zoom.us/docs/api/contact-center/ "operation/Getinboxemailnotificationlist") | `contact_center:read:inbox:admin` |
| [Get an inbox's users](https://developers.zoom.us/docs/api/contact-center/ "operation/listInboxUsers") | `contact_center:read:inbox_user:admin` |
| [Delete inbox messages](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxesMessagesDelete") | `contact_center:delete:inbox_messages:admin` |
| [Assign inbox access users](https://developers.zoom.us/docs/api/contact-center/ "operation/assignInboxUsers") | `contact_center:write:inbox_user:admin` |
| [List an inbox's messages](https://developers.zoom.us/docs/api/contact-center/ "operation/listInboxMessages") | `contact_center:read:inbox_messages:admin` |
| [Get inbox access queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listInboxQueues") | `contact_center:read:list_inbox_queues:admin` |
| [Update an inbox email notification](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateaninboxemailnotification") | `contact_center:update:inbox:admin` |
| [Assign inbox access queues](https://developers.zoom.us/docs/api/contact-center/ "operation/assignInboxQueues") | `contact_center:write:inbox_queue:admin` |
| [List inboxes](https://developers.zoom.us/docs/api/contact-center/ "operation/listInbox") | `contact_center:read:list_inboxes:admin` |
| [Delete an inbox message](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxMessageDelete") | `contact_center:delete:inbox_message:admin` |
| [Get an inbox](https://developers.zoom.us/docs/api/contact-center/ "operation/getInbox") | `contact_center:read:inbox:admin` |

### Logs

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List message history](https://developers.zoom.us/docs/api/contact-center/ "operation/getMessageHistory") | `contact_center:read:messaging:admin` |
| [List work item message history](https://developers.zoom.us/docs/api/contact-center/ "operation/getWorkItemMessageHistory") | `contact_center:read:engagement_log:admin` |
| [List voice call logs](https://developers.zoom.us/docs/api/contact-center/ "operation/listVoiceCall") | `contact_center:read:voice_call_log:admin` |
| [List voice call logs](https://developers.zoom.us/docs/api/contact-center/ma/ "operation/listVoiceCall") | `contact_center:read:voice_call_log:master` |
| [List email message history](https://developers.zoom.us/docs/api/contact-center/ "operation/getEmailMessageHistory") | `contact_center:read:engagement_log:admin` |
| [List SMS logs](https://developers.zoom.us/docs/api/contact-center/ "operation/listSMS") | `contact_center:read:sms_log:admin` |
| [List SMS logs](https://developers.zoom.us/docs/api/contact-center/ma/ "operation/listSMS") | `contact_center:read:sms_log:master` |

### Messaging

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Send a message](https://developers.zoom.us/docs/api/contact-center/ "operation/SendaMessage") | `contact_center:write:messaging:admin` |

### Notes

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List notes](https://developers.zoom.us/docs/api/contact-center/ "operation/notes") | `contact_center:read:list_notes:admin` |
| [Get a note](https://developers.zoom.us/docs/api/contact-center/ "operation/getNote") | `contact_center:read:note:admin` |
| [Update a note](https://developers.zoom.us/docs/api/contact-center/ "operation/noteUpdate") | `contact_center:update:note` |
| [List engagement notes](https://developers.zoom.us/docs/api/contact-center/ "operation/engagementNotes") | `contact_center:read:list_notes:admin` |

### Operating Hours

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/businessHourCreate") | `contact_center:write:business_hour:admin` |
| [List the business hours' queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listBusinessHourQueues") | `contact_center:read:business_hours_queue:admin` |
| [Update a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/closureSetUpdate") | `contact_center:update:closure_hour:admin` |
| [Create a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/closuresSetCreate") | `contact_center:write:closure_hour:admin` |
| [Update business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/businessHourUpdate") | `contact_center:update:business_hour:admin` |
| [List business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/listBusinessHours") | `contact_center:read:list_business_hours:admin` |
| [List the closures' queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listClosureSetQueues") | `contact_center:read:closure_hour_queue:admin` |
| [Get a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/getAClosureSet") | `contact_center:read:closure_hour:admin` |
| [List the business hours' flows](https://developers.zoom.us/docs/api/contact-center/ "operation/listBusinessHourFlows") | `contact_center:read:business_hours_flow:admin` |
| [Delete business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/businessHourDelete") | `contact_center:delete:business_hour:admin` |
| [Get business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/getABusinessHour") | `contact_center:read:business_hour:admin` |
| [Delete a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/closureSetDelete") | `contact_center:delete:closure_hour:admin` |
| [List closures](https://developers.zoom.us/docs/api/contact-center/ "operation/listClosures") | `contact_center:read:list_closure_hours:admin` |
| [List the closures' flows](https://developers.zoom.us/docs/api/contact-center/ "operation/listClosureSetFlows") | `contact_center:read:clousre_hour_flow:admin` |

### Queues

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update a queue's operating hours](https://developers.zoom.us/docs/api/contact-center/ "operation/QueueOperatingHoursUpdate") | `contact_center:patch:queue_operating_hours:admin` |
| [Update a queue agent](https://developers.zoom.us/docs/api/contact-center/ "operation/updateQueueAgent") | `contact_center:update:queue_agent:admin` |
| [Unassign a queue agent](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueAgent") | `contact_center:delete:queue_agent:admin` |
| [Assign queue agents](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueAgents") | `contact_center:write:queue_agent:admin` |
| [Delete a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/queueDelete") | `contact_center:delete:queue:admin` |
| [Assign queue dispositions](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueDispositions") | `contact_center:write:queue disposition:admin` |
| [Delete an attendee from a scheduled callback event](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteascheduledcallbackforanattendee") | `contact_center:delete:queue:admin` |
| [List queue dispositions](https://developers.zoom.us/docs/api/contact-center/ "operation/getQueueDispositions") | `contact_center:read:list_dispositions:admin` |
| [Batch delete queues](https://developers.zoom.us/docs/api/contact-center/ "operation/Batchdeletequeues") | `contact_center:delete:queue:admin` |
| [List queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listQueues") | `contact_center:read:list_queues:admin` |
| [Update a queue's interrupt settings](https://developers.zoom.us/docs/api/contact-center/ "operation/updateQueueInterrupts") | `contact_center:update:queue:admin` |
| [Get a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/getAQueue") | `contact_center:read:queue:admin` |
| [Unassign a queue disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueDisposition") | `contact_center:delete:queue_disposition:admin` |
| [Assign queue teams](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueTeams") | `contact_center:write:queue_team:admin` |
| [Unassign a queue team](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueTeam") | `contact_center:delete:queue_team:admin` |
| [Create a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/queueCreate") | `contact_center:write:queue:admin` |
| [Delete a queue's interrupt menu configuration](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueInterruptMenu") | `contact_center:delete:queue:admin` |
| [Assign a queue menu based interrupt](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueMenuBasedInterrupt") | `contact_center:update:queue:admin` |
| [Unassign a queue supervisor](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueSupervisor") | `contact_center:delete:queue_supervisor:admin` |
| [Update a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/queueUpdate") | `contact_center:update:queue:admin` |
| [Unassign a queue disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueDispositionSet") | `contact_center:delete:queue_disposition_set:admin` |
| [List queue templates](https://developers.zoom.us/docs/api/contact-center/ "operation/Listqueuetemplates") | `contact_center:read:queue:admin` |
| [Unassign multiple teams in a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/batchDeleteQueueTeams") | `contact_center:delete:queue_team:admin` |
| [List queue disposition sets](https://developers.zoom.us/docs/api/contact-center/ "operation/getQueueDispositionSets") | `contact_center:read:list_disposition_sets:admin` |
| [Batch create queues with a template](https://developers.zoom.us/docs/api/contact-center/ "operation/Batchcreatequeueswithatemplate") | `contact_center:write:queue:admin` |
| [Get a queue's operating hours](https://developers.zoom.us/docs/api/contact-center/ "operation/getAQueueOperatingHours") | `contact_center:read:queue_operating_hours:admin` |
| [List queue agents](https://developers.zoom.us/docs/api/contact-center/ "operation/getQueueAgents") | `contact_center:read:list_queue_agents:admin` |
| [Schedule a callback on a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/Scheduleacallbackonaqueue") | `contact_center:write:queue:admin` |
| [Assign queue supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueSupervisors") | `contact_center:delete:queue_supervisor:admin` |
| [Assign queue disposition sets](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueDispositionSets") | `contact_center:write:queue_disposition_set:admin` |
| [List queue supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/getQueueSupervisors") | `contact_center:delete:queue_supervisor:admin` |
| [List a queue's scheduled callbacks availability](https://developers.zoom.us/docs/api/contact-center/ "operation/Listqueuescheduledcallbacksavailability") | `contact_center:read:queue:admin` |

### Recordings

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete engagement recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteEngagementRecordings") | `contact_center:delete:recording:admin` |
| [List a user's recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listUserRecordings") | `contact_center:read:list_recordings:admin`, `contact_center:read:list_recordings` |
| [Delete a recording](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteRecording") | `contact_center:delete:recording:admin` |
| [List recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listRecordings") | `contact_center:read:list_recordings:admin` |
| [List engagement recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listEngagementRecordings") | `contact_center:read:list_recordings:admin` |
| [List queue recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listQueueRecordings") | `contact_center:read:list_recordings:admin`, `contact_center:read:list_recordings` |
| [Delete queue recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueRecordings") | `contact_center:delete:recording:admin` |
| [Delete a user's recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteUserRecordings") | `contact_center:delete:recording:admin` |

### Regions

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List regions](https://developers.zoom.us/docs/api/contact-center/ "operation/ListRegions") | `contact_center:read:list_regions:admin` |
| [Update a region](https://developers.zoom.us/docs/api/contact-center/ "operation/UpdateARegion") | `contact_center:udpate:region:admin` |
| [Delete a region](https://developers.zoom.us/docs/api/contact-center/ "operation/DeleteARegion") | `contact_center:delete:region:admin` |
| [Assign users to a region](https://developers.zoom.us/docs/api/contact-center/ "operation/AssignUsersToARegion") | `contact_center:write:region_user:admin` |
| [Create a region](https://developers.zoom.us/docs/api/contact-center/ "operation/CreateARegion") | `contact_center:write:region:admin` |
| [Get a region](https://developers.zoom.us/docs/api/contact-center/ "operation/GetARegion") | `contact_center:read:region:admin` |
| [List a region's users](https://developers.zoom.us/docs/api/contact-center/ "operation/ListRegion'sUsers") | `contact_center:read:list_region_users:admin` |

### Reports V2(CX Analytics)

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List historical queue performance dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalqueueperformancedatasetdata") | `contact_center:read:dataset_queue_performance:admin` |
| [List operation logs](https://developers.zoom.us/docs/api/contact-center/ "operation/listOperationLogs") | `contact_center:read:operation_logs:admin` |
| [List historical flow performance dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalflowperformancedatasetdata") | `contact_center:read:dataset_flow_performance:admin` |
| [List historical disposition dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricaldispositiondatasetdata") | `contact_center:read:dataset_disposition:admin` |
| [List historical agent timecard dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalagenttimecarddatasetdata") | `contact_center:read:dataset_agent_timecard:admin` |
| [List historical engagement dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listengagementdatasetdata") | `contact_center:read:dataset_engagement:admin` |
| [List historical Zoom Phone to Contact Center call journey data](https://developers.zoom.us/docs/api/contact-center/ "operation/ListhistoricalZoomphonetozcccalljourneydata") | `contact_center:read:call_journey_log:admin` |
| [List historical outbound dialer performance dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricaloutbounddialerperformancedatasetdata") | `contact_center:read:dataset_outbound_dialer_performance:admin` |
| [List historical engagement log data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalengagementlogs") | `contact_center:read:engagement_log:admin` |
| [List historical agent performance dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalagentperformancedatasetdata") | `contact_center:read:dataset_agent_performance:admin` |

### Reports(Legacy Reports)

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List historical queue's agents reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listQueueAgentMetric") | `contact_center:read:agent_report:admin` |
| [List historical detail reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listHistoricalDetailMetric") | `contact_center:read:engagement_report:admin` |
| [List agent leg reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listAgentLegMetric") | `contact_center:read:agent_report:admin` |
| [List agent's status history reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listAgentStatusHistory") | `contact_center:read:agent_status_report:admin` |
| [List agent's time sheet reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listAgentTimeSheet") | `contact_center:read:agent_report:admin` |
| [List historical agent reports by queue](https://developers.zoom.us/docs/api/contact-center/ "operation/listQueueAgentsMetrics") | `contact_center:read:agent_report:admin` |
| [List historical queue reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listHistoricalQueueMetric") | `contact_center:read:queue_report:admin` |

### Roles

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Unassign a role](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteRoleUser") | `contact_center:delete:role_user:admin` |
| [Create a role](https://developers.zoom.us/docs/api/contact-center/ "operation/createRole") | `contact_center:write:role:admin` |
| [Delete a role](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteRole") | `contact_center:delete:role:admin` |
| [Get a role](https://developers.zoom.us/docs/api/contact-center/ "operation/getRole") | `contact_center:read:role:admin` |
| [Update a role](https://developers.zoom.us/docs/api/contact-center/ "operation/updateRole") | `contact_center:update:role:admin` |
| [Delete role privileges](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteroleprivileges") | `contact_center:delete:role:admin` |
| [List users of a role](https://developers.zoom.us/docs/api/contact-center/ "operation/getRoleUsers") | `contact_center:read:list_role_users:admin` |
| [List roles](https://developers.zoom.us/docs/api/contact-center/ "operation/listRoles") | `contact_center:read:list_roles:admin` |
| [Assign a role](https://developers.zoom.us/docs/api/contact-center/ "operation/assignRoleUsers") | `contact_center:write:role_user:admin` |
| [Duplicate a role](https://developers.zoom.us/docs/api/contact-center/ "operation/Duplicatearole") | `contact_center:write:role:admin` |

### Routing Profiles

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a consumer routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Getaconsumerroutingprofile") | `contact_center:read:consumer_routing_profile:admin` |
| [Update a consumer routing profile's details](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateaconsumerroutingprofile'sdetails") | `contact_center:update:consumer_routing_profile:admin` |
| [List consumer routing profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/Listconsumerroutingprofiles") | `contact_center:read:consumer_routing_profile:admin` |
| [Create a consumer routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Createaconsumerroutingprofile") | `contact_center:write:consumer_routing_profile:admin` |
| [Get an agent routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/getAgentRoutingProfile") | `contact_center:read:agent_routing_profile:admin` |
| [List agent routing profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/Listagentroutingprofiles") | `contact_center:read:agent_routing_profile:admin` |
| [Update an agent routing profile's details](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateanagentroutingprofile'sdetails") | `contact_center:update:agent_routing_profile:admin` |
| [Delete a consumer routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteaconsumerroutingprofile") | `contact_center:delete:consumer_routing_profile:admin` |
| [Delete an agent routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteanagentroutingprofile") | `contact_center:delete:agent_routing_profile:admin` |
| [Create an agent routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Createanagentroutingprofile") | `contact_center:write:agent_routing_profile:admin` |

### SMS

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Send an SMS](https://developers.zoom.us/docs/api/contact-center/ "operation/contactCenterSMS") | `contact_center:write:sms:admin` |

### Skills

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a skill category](https://developers.zoom.us/docs/api/contact-center/ "operation/getSkillCategory") | `contact_center:read:skill_category:admin` |
| [Create a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/skillCreate") | `contact_center:write:skill:admin` |
| [Delete a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/skillDelete") | `contact_center:delete:skill:admin` |
| [Update a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/skillNameUpdate") | `contact_center:update:skill:admin` |
| [List users of a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/listSkillUsers") | `contact_center:read:list_skill_users:admin` |
| [List skills](https://developers.zoom.us/docs/api/contact-center/ "operation/listSkills") | `contact_center:read:list_skills:admin` |
| [Create a skill category](https://developers.zoom.us/docs/api/contact-center/ "operation/SkillCategoryCreate") | `contact_center:write:skill_category:admin` |
| [Get a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/getSkill") | `contact_center:read:skill:admin` |
| [Delete a skill category](https://developers.zoom.us/docs/api/contact-center/ "operation/SkillCategoryDelete") | `contact_center:delete:skill_category:admin` |
| [Update a skill category](https://developers.zoom.us/docs/api/contact-center/ "operation/SkillCategoryUpdate") | `contact_center:update:skill_category:admin` |
| [List skill categories](https://developers.zoom.us/docs/api/contact-center/ "operation/listSkillCategory") | `contact_center:read:list_skill_categories:admin` |

### Teams

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Unassign team supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/unassignTeamSupervisors") | `contact_center:delete:team:admin` |
| [Get a team](https://developers.zoom.us/docs/api/contact-center/ "operation/getTeamDetail") | `contact_center:read:team:admin` |
| [List teams](https://developers.zoom.us/docs/api/contact-center/ "operation/listTeams") | `contact_center:read:team:admin` |
| [List team's parent teams](https://developers.zoom.us/docs/api/contact-center/ "operation/getTeamParentTeams") | `contact_center:read:team:admin` |
| [List team agents](https://developers.zoom.us/docs/api/contact-center/ "operation/listTeamAgents") | `contact_center:read:team:admin` |
| [Create a team](https://developers.zoom.us/docs/api/contact-center/ "operation/CreateTeam") | `contact_center:write:team:admin` |
| [Move a team](https://developers.zoom.us/docs/api/contact-center/ "operation/moveTeam") | `contact_center:update:team:admin` |
| [Delete a team](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteTeam") | `contact_center:delete:team:admin` |
| [List a team's child teams](https://developers.zoom.us/docs/api/contact-center/ "operation/getTeamChildTeams") | `contact_center:read:team:admin` |
| [Assign team agents](https://developers.zoom.us/docs/api/contact-center/ "operation/assignTeamAgents") | `contact_center:write:team:admin` |
| [Update a team](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateateam") | `contact_center:update:team:admin` |
| [Assign team supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/assignTeamSupervisors") | `contact_center:write:team:admin` |
| [List team supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/listTeamSupervisors") | `contact_center:read:team:admin` |
| [Unassign team agents](https://developers.zoom.us/docs/api/contact-center/ "operation/unassignTeamAgents") | `contact_center:delete:team:admin` |

### Users

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Batch update user status](https://developers.zoom.us/docs/api/contact-center/ "operation/Batchupdateuserstatus") | `contact_center:write:batch_users:admin` |
| [Create a user's profile](https://developers.zoom.us/docs/api/contact-center/ "operation/createUser") | `contact_center:write:user:admin` |
| [Update a user's status](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateauser'sstatus") | `contact_center:update:user:admin` |
| [Batch create user profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/BatchCreateUsers") | `contact_center:write:batch_users:admin` |
| [Batch delete user profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/batchDeleteUsers") | `contact_center:delete:batch_users:admin` |
| [Get a user template](https://developers.zoom.us/docs/api/contact-center/ "operation/Getanusertemplate") | `contact_center:read:user_templates:admin` |
| [List user templates](https://developers.zoom.us/docs/api/contact-center/ "operation/ListUserTemplates") | `contact_center:read:user_templates:admin` |
| [Delete a user template](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteAUserTemplate") | `contact_center:delete:user_templates:admin` |
| [Unassign user's skill](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteASkill") | `contact_center:delete:user_skill:admin` |
| [List user's queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listUserQueues") | `contact_center:read:list_user_queues:admin` |
| [Assign user's skills](https://developers.zoom.us/docs/api/contact-center/ "operation/assignSkills") | `contact_center:write:user_skill:admin` |
| [Update a user template](https://developers.zoom.us/docs/api/contact-center/ "operation/updateAUserTemplate") | `contact_center:update:user_templates:admin` |
| [List user's skills](https://developers.zoom.us/docs/api/contact-center/ "operation/ListAUserSkills") | `contact_center:read:list_user_skills:admin` |
| [Create a user template](https://developers.zoom.us/docs/api/contact-center/ "operation/createAUserTemplate") | `contact_center:write:user_templates:admin` |
| [Update a user's profile](https://developers.zoom.us/docs/api/contact-center/ "operation/userUpdate") | `contact_center:update:user:admin` |
| [Delete a user's profile](https://developers.zoom.us/docs/api/contact-center/ "operation/userDelete") | `contact_center:delete:user:admin` |
| [Get a user's profile](https://developers.zoom.us/docs/api/contact-center/ "operation/userGet") | `contact_center:read:user:admin` |
| [Batch update user profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/BatchUpdateUsers") | `contact_center:update:batch_users:admin` |
| [List users' profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/users") | `contact_center:read:list_users:admin` |

### Variables

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete a variable](https://developers.zoom.us/docs/api/contact-center/ "operation/variableDelete") | `contact_center:delete:variable:admin` |
| [List variables](https://developers.zoom.us/docs/api/contact-center/ "operation/variables") | `contact_center:read:list_variables:admin` |
| [List variable groups](https://developers.zoom.us/docs/api/contact-center/ "operation/listVariableGroups") | `contact_center:read:list_variable_groups:admin` |
| [Get a variable log](https://developers.zoom.us/docs/api/contact-center/ "operation/getVariableLog") | `contact_center:read:variable_log:admin` |
| [Get a variable group](https://developers.zoom.us/docs/api/contact-center/ "operation/getAVariableGroup") | `contact_center:read:variable_group:admin` |
| [List variable logs](https://developers.zoom.us/docs/api/contact-center/ "operation/listVariableLogs") | `contact_center:read:list_variable_logs:admin` |
| [Create a variable](https://developers.zoom.us/docs/api/contact-center/ "operation/createVariable") | `contact_center:write:variable:admin` |
| [Delete a variable group](https://developers.zoom.us/docs/api/contact-center/ "operation/DeleteGroup") | `contact_center:delete:variable_group:admin` |
| [Delete a variable log](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteVariableLog") | `contact_center:delete:variable_log:admin` |
| [Update a variable group](https://developers.zoom.us/docs/api/contact-center/ "operation/updateVariableGroup") | `contact_center:update:variable_group:admin` |
| [Get a variable](https://developers.zoom.us/docs/api/contact-center/ "operation/variableGet") | `contact_center:read:variable:admin` |
| [Create a variable group](https://developers.zoom.us/docs/api/contact-center/ "operation/createVariableGroup") | `contact_center:write:variable_group:admin` |
| [Update a variable](https://developers.zoom.us/docs/api/contact-center/ "operation/variableUpdate") | `contact_center:update:variable:admin` |

## Docs


### File Management

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create a new file](https://developers.zoom.us/docs/api/canvas/ "operation/CreateDoc") | `docs:write:file`, `docs:write:file:admin` |
| [Modify metadata of a file](https://developers.zoom.us/docs/api/canvas/ "operation/ModifyMetadata") | `docs:update:file`, `docs:update:file:admin` |
| [Get metadata of a file](https://developers.zoom.us/docs/api/canvas/ "operation/QueryFileMetadata") | `docs:read:file`, `docs:read:file:admin` |
| [List all children of a file](https://developers.zoom.us/docs/api/canvas/ "operation/ListAllChildren") | `docs:read:list_children`, `docs:read:list_children:admin` |
| [Delete a file](https://developers.zoom.us/docs/api/canvas/ "operation/DeleteFile") | `docs:delete:file`, `docs:delete:file:admin` |

### File Uploads

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create file upload for docs import or attachments](https://developers.zoom.us/docs/api/canvas/ "operation/Uploadfilefordocsimportorattachments") | `docs:write:file_uploads`, `docs:write:file_uploads:admin` |

### Import

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get file import status](https://developers.zoom.us/docs/api/canvas/ "operation/Getdocsfileimportstatus") | `docs:read:import`, `docs:read:import:admin` |
| [Create a new file by import](https://developers.zoom.us/docs/api/canvas/ "operation/Createanewfilebyimport") | `docs:write:import`, `docs:write:import:admin` |

## Marketplace


### App

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List apps](https://developers.zoom.us/docs/api/marketplace/ "operation/ListApps") | `marketplace:read:list_apps:admin` |
| [Get an app's user requests](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppUserRequests") | `marketplace:read:app_request:admin` |
| [Update app's request status](https://developers.zoom.us/docs/api/marketplace/ "operation/updateAppRequestStatus") | `marketplace:update:app_request:admin` |
| [Update app pre approval setting](https://developers.zoom.us/docs/api/marketplace/ "operation/Updateapppreapprovalsetting") | `marketplace:write:app_pre_approve:admin` |
| [Generate Zoom App Deeplink](https://developers.zoom.us/docs/api/marketplace/ "operation/GenerateZoomAppDeeplink") | `marketplace:write:app_deeplink:admin` |
| [Get user's custom field values](https://developers.zoom.us/docs/api/marketplace/ "operation/getCustomFieldValues") | `marketplace:read:custom_fields:admin`, `marketplace:read:custom_fields` |
| [Get API call logs](https://developers.zoom.us/docs/api/marketplace/ "operation/Getapicalllogs") | `marketplace:read:list_api_logs:admin` |
| [Send app notifications](https://developers.zoom.us/docs/api/marketplace/ "operation/Sendappnotifications") | `marketplace:write:notifications` |
| [Create apps](https://developers.zoom.us/docs/api/marketplace/ "operation/CreateApps") | `marketplace:write:app`, `marketplace:write:app:admin` |
| [Create apps](https://developers.zoom.us/docs/api/marketplace/ma/ "operation/CreateApps") | `marketplace:write:app:master` |
| [Get app user entitlements](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppUserEntitlementRequests") | `marketplace:read:list_user_entitlements`, `marketplace:read:list_user_entitlements:admin` |
| [Get a user's entitlements](https://developers.zoom.us/docs/api/marketplace/ "operation/getUserEntitlementRequests") | `marketplace:read:list_user_entitlements`, `marketplace:read:list_user_entitlements:admin` |
| [Get information about an app](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppInfo") | `marketplace:read:app`, `marketplace:read:app:admin` |
| [Add app allow requests for users](https://developers.zoom.us/docs/api/marketplace/ "operation/AddAppAllowRequestsForUsers") | `marketplace:write:app_request:admin` |
| [Rotate client secret](https://developers.zoom.us/docs/api/marketplace/ "operation/RotateClientSecret") | `marketplace:update:client_secret` |
| [Get a user's app requests](https://developers.zoom.us/docs/api/marketplace/ "operation/getUserAppRequests") | `marketplace:read:list_user_app_requests:admin`, `marketplace:read:list_user_app_requests` |
| [Enable or disable user app subscription](https://developers.zoom.us/docs/api/marketplace/ "operation/Enable/Disableuserappsubscription") | `marketplace:write:app:admin` |
| [Deletes an app](https://developers.zoom.us/docs/api/marketplace/ "operation/deleteApp") | `marketplace:write:app`, `marketplace:write:app:admin` |

### Manifest

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Export an app manifest from an existing app](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppManifest") | `marketplace:read:app`, `marketplace:read:app:admin` |
| [Update an app by manifest](https://developers.zoom.us/docs/api/marketplace/ "operation/updateAppByManifest") | `marketplace:write:app`, `marketplace:write:app:admin` |
| [Validate an app manifest](https://developers.zoom.us/docs/api/marketplace/ "operation/validatingManifest") | `marketplace:read:app`, `marketplace:read:app:admin` |

## QSS


### Dashboards

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List meeting participants QoS Summary](https://developers.zoom.us/docs/api/qss/ "operation/dashboardMeetingParticipantsQOSSummary") | `dashboard:read:list_meeting_participants_qos:admin` |
| [List meeting participants QoS Summary](https://developers.zoom.us/docs/api/qss/ma/ "operation/dashboardMeetingParticipantsQOSSummary") | `dashboard:read:list_meeting_participants_qos:master` |
| [List webinar participants QoS Summary](https://developers.zoom.us/docs/api/qss/ "operation/dashboardWebinarParticipantsQOSSummary") | `dashboard:read:list_webinar_participants_qos:admin` |
| [List webinar participants QoS Summary](https://developers.zoom.us/docs/api/qss/ma/ "operation/dashboardWebinarParticipantsQOSSummary") | `dashboard:read:list_webinar_participants_qos:master` |

## SCIM


### Group

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create a group](https://developers.zoom.us/docs/api/scim2/ "operation/groupScim2Create") | `scim2:admin` |
| [List groups](https://developers.zoom.us/docs/api/scim2/ "operation/groupSCIM2List") | `scim2:admin` |
| [Delete a group](https://developers.zoom.us/docs/api/scim2/ "operation/groupSCIM2Delete") | `scim2:admin` |
| [Get a group](https://developers.zoom.us/docs/api/scim2/ "operation/groupSCIM2Get") | `scim2:admin` |
| [Update a group](https://developers.zoom.us/docs/api/scim2/ "operation/groupSCIM2Update") | `scim2:admin` |

### User

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Deactivate a user](https://developers.zoom.us/docs/api/scim2/ "operation/userADSCIM2Deactivate") | `scim2:admin` |
| [Delete a user](https://developers.zoom.us/docs/api/scim2/ "operation/userSCIM2Delete") | `scim2:admin` |
| [Update a user](https://developers.zoom.us/docs/api/scim2/ "operation/userSCIM2Update") | `scim2:admin` |
| [Get a user](https://developers.zoom.us/docs/api/scim2/ "operation/userSCIM2Get") | `scim2:admin` |
| [Create a user](https://developers.zoom.us/docs/api/scim2/ "operation/userScim2Create") | `scim2:admin` |
| [List users](https://developers.zoom.us/docs/api/scim2/ "operation/userSCIM2List") | `scim2:admin` |

## Tasks


### Assignee

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add assignees to a task](https://developers.zoom.us/docs/api/tasks/ "operation/addTasksAssignees") | `tasks:write:assignees`, `tasks:write:assignees:admin` |
| [Get assignees of a task](https://developers.zoom.us/docs/api/tasks/ "operation/GetAssigneesOfATask") | `tasks:read:assignees`, `tasks:read:assignees:admin` |
| [Remove Assignee from task](https://developers.zoom.us/docs/api/tasks/ "operation/removeTaskAssignee") | `tasks:delete:assignees`, `tasks:delete:assignees:admin` |

### Collaborator

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add collaborators to a task](https://developers.zoom.us/docs/api/tasks/ "operation/addTasksCollaborators") | `tasks:write:collaborators`, `tasks:write:collaborators:admin` |
| [Remove collaborator from task](https://developers.zoom.us/docs/api/tasks/ "operation/removeTaskCollaborator") | `tasks:delete:collaborator:admin`, `tasks:delete:collaborator` |
| [Get collaborators of a task](https://developers.zoom.us/docs/api/tasks/ "operation/Getcollaboratorsofatask") | `tasks:read:list_collaborators`, `tasks:read:list_collaborators:admin` |

### Comment

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete a task's comment](https://developers.zoom.us/docs/api/tasks/ "operation/DeleteTaskComment") | `tasks:delete:comment:admin`, `tasks:delete:comment` |
| [Get a task's comments](https://developers.zoom.us/docs/api/tasks/ "operation/GetAV1TasksComment") | `tasks:read:comments`, `tasks:read:comments:admin` |
| [Add a comment to task](https://developers.zoom.us/docs/api/tasks/ "operation/addComment") | `tasks:write:comment:admin`, `tasks:write:comment` |

### Tasks

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update task fields](https://developers.zoom.us/docs/api/tasks/ "operation/updateTask") | `tasks:update:task`, `tasks:update:task:admin` |
| [Delete a task](https://developers.zoom.us/docs/api/tasks/ "operation/deleteTask") | `tasks:delete:task:admin`, `tasks:delete:task` |
| [Create a new task](https://developers.zoom.us/docs/api/tasks/ "operation/createTask") | `tasks:write:task` |
| [Get task details](https://developers.zoom.us/docs/api/tasks/ "operation/getTaskDetail") | `tasks:read:task`, `tasks:read:task:admin` |
| [List tasks](https://developers.zoom.us/docs/api/tasks/ "operation/getMyTasks") | `tasks:read:list_tasks:admin`, `tasks:read:list_tasks` |

## Team Chat


### Chat Channel Mention Group

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add channel members to a mention group](https://developers.zoom.us/docs/api/chat/ "operation/addAChannelMembersToMentionGroup") | `team_chat:update:mention_group`, `team_chat:update:mention_group:admin` |
| [List channel mention groups](https://developers.zoom.us/docs/api/chat/ "operation/getChannelMentionGroup") | `team_chat:read:mention_group`, `team_chat:read:mention_group:admin` |
| [Remove channel mention group members](https://developers.zoom.us/docs/api/chat/ "operation/removeChannelMentionGroupMembers") | `team_chat:update:mention_group`, `team_chat:update:mention_group:admin` |
| [Update a channel mention group information](https://developers.zoom.us/docs/api/chat/ "operation/updateChannelMentionGroup") | `team_chat:update:mention_group`, `team_chat:update:mention_group:admin` |
| [Create a channel mention group](https://developers.zoom.us/docs/api/chat/ "operation/createChannelMentionGroup") | `team_chat:write:mention_group:admin`, `team_chat:write:mention_group` |
| [Delete a channel mention group](https://developers.zoom.us/docs/api/chat/ "operation/deleteAChannelMentionGroup") | `team_chat:delete:mention_group`, `team_chat:delete:mention_group:admin` |
| [List the members of a mention group](https://developers.zoom.us/docs/api/chat/ "operation/listTheMembersOfMentionGroup") | `team_chat:read:mention_group`, `team_chat:read:mention_group:admin` |

### Chat Channels

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List channel members](https://developers.zoom.us/docs/api/chat/ "operation/listUserLevelChannelMembers") | `team_chat:read:list_members`, `team_chat:read:list_members:admin` |
| [Create a channel](https://developers.zoom.us/docs/api/chat/ "operation/createChannel") | `team_chat:write:user_channel`, `team_chat:write:user_channel:admin` |
| [List channel members (Groups)](https://developers.zoom.us/docs/api/chat/ "operation/listChannelMembersGroups") | `team_chat:read:list_groups:admin` |
| [Update a channel](https://developers.zoom.us/docs/api/chat/ "operation/updateUserLevelChannel") | `team_chat:update:channel`, `team_chat:update:channel:admin` |
| [Remove a member (group)](https://developers.zoom.us/docs/api/chat/ "operation/removeAMemberGroup") | `team_chat:delete:group:admin` |
| [Remove a member](https://developers.zoom.us/docs/api/chat/ "operation/removeAUserLevelChannelMember") | `team_chat:delete:member`, `team_chat:delete:member:admin` |
| [List channel activity logs](https://developers.zoom.us/docs/api/chat/ "operation/listAllChannelActivityLogs") | `team_chat:read:list_channel_activity_logs:admin` |
| [Leave a channel](https://developers.zoom.us/docs/api/chat/ "operation/leaveChannel") | `team_chat:delete:member`, `team_chat:delete:member:admin` |
| [Perform operations on channels](https://developers.zoom.us/docs/api/chat/ "operation/PerformOperationsOnChannels") | `team_chat:update:archive_channels`, `team_chat:update:archive_channels:admin` |
| [List user's channels](https://developers.zoom.us/docs/api/chat/ "operation/getChannels") | `team_chat:read:list_user_channels`, `team_chat:read:list_user_channels:admin` |
| [Invite channel members (Groups)](https://developers.zoom.us/docs/api/chat/ "operation/inviteChannelMembersGroups") | `team_chat:write:groups:admin` |
| [Join a channel](https://developers.zoom.us/docs/api/chat/ "operation/joinChannel") | `team_chat:write:member` |
| [Invite channel members](https://developers.zoom.us/docs/api/chat/ "operation/InviteUserLevelChannelMembers") | `team_chat:write:members`, `team_chat:write:members:admin` |
| [Get a channel](https://developers.zoom.us/docs/api/chat/ "operation/getUserLevelChannel") | `team_chat:read:channel`, `team_chat:read:channel:admin` |
| [Delete a channel](https://developers.zoom.us/docs/api/chat/ "operation/deleteUserLevelChannel") | `team_chat:delete:channel`, `team_chat:delete:channel:admin` |
| [Batch remove members from a channel](https://developers.zoom.us/docs/api/chat/ "operation/batchRemoveChannelMembers") | `team_chat:delete:batch_members`, `team_chat:delete:batch_members:admin` |

### Chat Channels (Account-level)

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List channel administrators](https://developers.zoom.us/docs/api/chat/ "operation/listChannelAdministrators") | `team_chat:read:list_administrators:admin` |
| [Get a channel](https://developers.zoom.us/docs/api/chat/ "operation/getChannel") | `team_chat:read:user_channel`, `team_chat:read:user_channel:admin` |
| [Invite channel members](https://developers.zoom.us/docs/api/chat/ "operation/inviteChannelMembers") | `team_chat:write:members`, `team_chat:write:members:admin` |
| [Batch demote channel administrators](https://developers.zoom.us/docs/api/chat/ "operation/batchDemoteChannelAdministrators") | `team_chat:delete:batch_administrators:admin` |
| [Search user's or account's channels](https://developers.zoom.us/docs/api/chat/ "operation/searchChannels") | `team_chat:write:search_channels`, `team_chat:write:search_channels:admin` |
| [Promote channel members to administrators](https://developers.zoom.us/docs/api/chat/ "operation/promoteChannelMembersAsAdmin") | `team_chat:write:administrator:admin` |
| [Remove a member](https://developers.zoom.us/docs/api/chat/ "operation/removeAChannelMember") | `team_chat:delete:member:admin` |
| [Batch delete channels](https://developers.zoom.us/docs/api/chat/ "operation/batchDeleteChannelsAccountLevel") | `team_chat:delete:channels`, `team_chat:delete:channels:admin` |
| [List channel members](https://developers.zoom.us/docs/api/chat/ "operation/listChannelMembers") | `team_chat:read:list_members`, `team_chat:read:list_members:admin` |
| [Delete a channel](https://developers.zoom.us/docs/api/chat/ "operation/deleteChannel") | `team_chat:delete:user_channel`, `team_chat:delete:user_channel:admin` |
| [Update retention policy of a channel](https://developers.zoom.us/docs/api/chat/ "operation/updateChannelRetention") | `team_chat:update:retention:admin` |
| [Get retention policy of a channel](https://developers.zoom.us/docs/api/chat/ "operation/getChannelRetention") | `team_chat:read:retention:admin` |
| [List channel activity logs](https://developers.zoom.us/docs/api/chat/ "operation/listChannelActivityLogs") | `team_chat:read:list_channel_activity_logs:admin` |
| [List account's public channels](https://developers.zoom.us/docs/api/chat/ "operation/getAccountChannels") | `team_chat:read:list_channels:admin` |
| [Update a channel](https://developers.zoom.us/docs/api/chat/ "operation/updateChannel") | `team_chat:update:user_channel`, `team_chat:update:user_channel:admin` |
| [Batch remove members from a user's channel](https://developers.zoom.us/docs/api/chat/ "operation/batchRemoveUserChannelMembers") | `team_chat:delete:member:admin` |

### Chat Emoji

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add a custom emoji](https://developers.zoom.us/docs/api/chat/ "operation/addACustomEmoji") | `team_chat:write:custom_emoji`, `team_chat:write:custom_emoji:admin` |
| [Delete a custom emoji](https://developers.zoom.us/docs/api/chat/ "operation/DeleteCustomEmoji") | `team_chat:delete:custom_emoji`, `team_chat:delete:custom_emoji:admin` |
| [List custom emojis](https://developers.zoom.us/docs/api/chat/ "operation/listCustomEmojis") | `team_chat:read:list_custom_emojis`, `team_chat:read:list_custom_emojis:admin` |

### Chat Files

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Send a chat file](https://developers.zoom.us/docs/api/chat/ "operation/sendChatFile") | `team_chat:write:message_files`, `team_chat:write:message_files:admin` |
| [Get file info](https://developers.zoom.us/docs/api/chat/ "operation/getFileInfo") | `team_chat:read:file`, `team_chat:read:file:admin` |
| [Upload a chat file](https://developers.zoom.us/docs/api/chat/ "operation/uploadAChatFile") | `team_chat:write:files`, `team_chat:write:files:admin` |
| [Delete a chat file](https://developers.zoom.us/docs/api/chat/ "operation/deleteChatFile") | `team_chat:delete:file`, `team_chat:delete:file:admin` |

### Chat Messages

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a message](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessage") | `team_chat:read:user_message`, `team_chat:read:user_message:admin` |
| [Delete a scheduled message](https://developers.zoom.us/docs/api/chat/ "operation/deleteScheduleMessage") | `team_chat:delete:scheduled_message` |
| [List pinned history messages of channel](https://developers.zoom.us/docs/api/chat/ "operation/listChannelPinnedMessages") | `team_chat:read:list_pinned_messages` |
| [React to a chat message](https://developers.zoom.us/docs/api/chat/ "operation/reactMessage") | `team_chat:update:message_emoji`, `team_chat:update:message_emoji:admin` |
| [Delete a message](https://developers.zoom.us/docs/api/chat/ "operation/deleteChatMessage") | `team_chat:delete:user_message`, `team_chat:delete:user_message:admin` |
| [Perform operations on the message of channel](https://developers.zoom.us/docs/api/chat/ "operation/PerformMessageOfChannel") | `team_chat:update:pin_message` |
| [Update a message](https://developers.zoom.us/docs/api/chat/ "operation/editMessage") | `team_chat:update:user_message`, `team_chat:update:user_message:admin` |
| [List user's chat messages](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessages") | `team_chat:read:list_user_messages`, `team_chat:read:list_user_messages:admin` |
| [Get a forwarded message](https://developers.zoom.us/docs/api/chat/ "operation/getForwardedMessage") | `team_chat:read:user_message`, `team_chat:read:user_message:admin` |
| [Add or remove a bookmark](https://developers.zoom.us/docs/api/chat/ "operation/addOrRemoveABookmark") | `team_chat:update:bookmark` |
| [List scheduled messages](https://developers.zoom.us/docs/api/chat/ "operation/listScheduledMessages") | `team_chat:read:list_scheduled_messages` |
| [Send a chat message](https://developers.zoom.us/docs/api/chat/ "operation/sendaChatMessage") | `team_chat:write:user_message`, `team_chat:write:user_message:admin` |
| [List bookmarks](https://developers.zoom.us/docs/api/chat/ "operation/fetchBookmarks") | `team_chat:read:list_bookmarks` |
| [Mark message read or unread](https://developers.zoom.us/docs/api/chat/ "operation/markMessage") | `team_chat:update:message_status`, `team_chat:update:message_status:admin` |
| [Retrieve a thread](https://developers.zoom.us/docs/api/chat/ "operation/retrieveThread") | `team_chat:read:thread_message`, `team_chat:read:thread_message:admin` |

### Chat Migration

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get migrated Zoom channel IDs](https://developers.zoom.us/docs/api/chat/ "operation/getMigrationChannelsMapping") | `team_chat:read:migrated_channels:admin` |
| [Migrate channel members](https://developers.zoom.us/docs/api/chat/ "operation/MigrateChannelMembers") | `team_chat:write:migrate_channel_members:admin` |
| [Get migrated Zoom user IDs](https://developers.zoom.us/docs/api/chat/ "operation/getMigrationUsersMapping") | `team_chat:read:migrated_users:admin` |
| [Migrate chat messages](https://developers.zoom.us/docs/api/chat/ "operation/MigrateChatMessages") | `team_chat:write:migrate_chat_messages:admin` |
| [Migrate a chat channel](https://developers.zoom.us/docs/api/chat/ "operation/MigrateAChatChannel") | `team_chat:write:migrate_a_chat_channel:admin` |
| [Migrate chat message reactions](https://developers.zoom.us/docs/api/chat/ "operation/MigrateChatMessageReactions") | `team_chat:write:migrate_chat_message_reactions:admin` |

### Chat Reminder

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List reminders](https://developers.zoom.us/docs/api/chat/ "operation/listReminders") | `team_chat:read:list_reminders` |
| [Create a reminder message](https://developers.zoom.us/docs/api/chat/ "operation/createReminderForMessage") | `team_chat:write:reminder` |
| [Delete a reminder for a message](https://developers.zoom.us/docs/api/chat/ "operation/deleteReminderForMessage") | `team_chat:delete:reminder` |

### Chat Sessions

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Star or unstar a channel or contact user](https://developers.zoom.us/docs/api/chat/ "operation/starUnstarChannelContact") | `team_chat:update:chat_control`, `team_chat:update:chat_control:admin` |
| [List a user's chat sessions](https://developers.zoom.us/docs/api/chat/ "operation/getChatSessions") | `team_chat:read:list_user_sessions`, `team_chat:read:list_user_sessions:admin` |

### Contacts

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get user's contact details](https://developers.zoom.us/docs/api/chat/ "operation/getUserContact") | `team_chat:read:contact` |
| [Search company contacts](https://developers.zoom.us/docs/api/chat/ "operation/searchCompanyContacts") | `contact:read:list_contacts`, `contact:read:list_contacts:admin` |
| [List user's contacts](https://developers.zoom.us/docs/api/chat/ "operation/getUserContacts") | `team_chat:read:list_contacts` |

### IM Groups

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupUpdate") | `contact_group:update:group:admin` |
| [Update an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupUpdate") | `contact_group:update:group:master` |
| [Add IM directory group members](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembersCreate") | `contact_group:write:member:admin` |
| [Add IM directory group members](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembersCreate") | `contact_group:write:member:master` |
| [List IM directory groups](https://developers.zoom.us/docs/api/chat/ "operation/imGroups") | `contact_group:read:list_groups:admin` |
| [List IM directory groups](https://developers.zoom.us/docs/api/chat/ "operation/imGroups") | `contact_group:read:list_groups:master` |
| [Delete an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupDelete") | `contact_group:delete:group:admin` |
| [Delete an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupDelete") | `contact_group:delete:group:master` |
| [Retrieve an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroup") | `contact_group:read:group:admin` |
| [Retrieve an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroup") | `contact_group:read:group:master` |
| [Delete IM directory group member](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembersDelete") | `contact_group:delete:member:admin` |
| [Delete IM directory group member](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembersDelete") | `contact_group:delete:member:master` |
| [Create an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupCreate") | `contact_group:write:group:admin` |
| [Create an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupCreate") | `contact_group:write:group:master` |
| [List IM directory group members](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembers") | `contact_group:read:list_members:admin` |
| [List IM directory group members](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembers") | `contact_group:read:list_members:master` |

### Invitations

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Send new contact invitation](https://developers.zoom.us/docs/api/chat/ "operation/sendNewContactInvitation") | `team_chat:write:contact_information:admin`, `team_chat:write:contact_information` |

### Legal Hold

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add a legal hold matter](https://developers.zoom.us/docs/api/chat/ "operation/addLegalHoldMatter") | `team_chat:write:legal_hold_matter:admin` |
| [Download legal hold files for given matter](https://developers.zoom.us/docs/api/chat/ "operation/downloadLegalHoldFiles") | `team_chat:read:legal_hold_matter_file:admin` |
| [List legal hold files by given matter](https://developers.zoom.us/docs/api/chat/ "operation/listLegalHoldFiles") | `team_chat:read:list_legal_hold_matter_files:admin` |
| [Update legal hold matter](https://developers.zoom.us/docs/api/chat/ "operation/updateLegalHoldMatter") | `team_chat:update:legal_hold_matter:admin` |
| [List legal hold matters](https://developers.zoom.us/docs/api/chat/ "operation/listLegalHoldMatters") | `team_chat:read:list_legal_hold_matters:admin` |
| [Delete legal hold matters](https://developers.zoom.us/docs/api/chat/ "operation/deleteLegalHoldMatters") | `team_chat:delete:legal_hold_matter:admin` |

### Reports

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get chat sessions reports](https://developers.zoom.us/docs/api/chat/ "operation/reportChatSessions") | `report:read:list_chat_sessions:admin` |
| [Get chat message reports](https://developers.zoom.us/docs/api/chat/ "operation/reportChatMessages") | `report:read:chat_session:admin` |

### Shared Spaces

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Remove members from a shared space](https://developers.zoom.us/docs/api/chat/ "operation/deleteSpaceMembers") | `team_chat:delete:shared_space_members`, `team_chat:delete:shared_space_members:admin` |
| [List shared spaces](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaces") | `team_chat:read:list_shared_spaces`, `team_chat:read:list_shared_spaces:admin` |
| [List shared space members](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceMembers") | `team_chat:read:list_shared_space_members`, `team_chat:read:list_shared_space_members:admin` |
| [Delete a shared space](https://developers.zoom.us/docs/api/chat/ "operation/deleteSpace") | `team_chat:delete:shared_space`, `team_chat:delete:shared_space:admin` |
| [Get a shared space](https://developers.zoom.us/docs/api/chat/ "operation/getASharedSpace") | `team_chat:read:shared_space`, `team_chat:read:shared_space:admin` |
| [Update shared space settings](https://developers.zoom.us/docs/api/chat/ "operation/updateSharedSpaceSettings") | `team_chat:update:shared_space`, `team_chat:update:shared_space:admin` |
| [Promote shared space members to administrators](https://developers.zoom.us/docs/api/chat/ "operation/promoteSpaceMembers") | `team_chat:write:shared_space_administrators`, `team_chat:write:shared_space_administrators:admin` |
| [List shared space channels](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceChannels") | `team_chat:read:list_shared_space_channels`, `team_chat:read:list_shared_space_channels:admin` |
| [Add members to a shared space](https://developers.zoom.us/docs/api/chat/ "operation/addSpaceMembers") | `team_chat:write:shared_space_members`, `team_chat:write:shared_space_members:admin` |
| [Demote shared space administrators to members](https://developers.zoom.us/docs/api/chat/ "operation/demoteSpaceAdmins") | `team_chat:delete:shared_space_administrators`, `team_chat:delete:shared_space_administrators:admin` |
| [Create a shared space](https://developers.zoom.us/docs/api/chat/ "operation/createSpace") | `team_chat:write:shared_space`, `team_chat:write:shared_space:admin` |
| [Move shared space channels](https://developers.zoom.us/docs/api/chat/ "operation/updateSharedSpaceChannels") | `team_chat:update:shared_space_channels` |
| [Transfer shared space ownership](https://developers.zoom.us/docs/api/chat/ "operation/transferSpaceOwner") | `team_chat:update:shared_space_owner`, `team_chat:update:shared_space_owner:admin` |

## Whiteboard


### Archiving

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List whiteboards sessions](https://developers.zoom.us/docs/api/whiteboard/ "operation/Createwhiteboardsarchivefiles") | `whiteboard:read:list_sessions`, `whiteboard:read:list_sessions:admin` |
| [Download Whiteboards activity file](https://developers.zoom.us/docs/api/whiteboard/ "operation/Downloadwhiteboardsactivityfile") | `whiteboard:read:archived_file`, `whiteboard:read:archived_file:admin` |
| [List whiteboard sessions activities](https://developers.zoom.us/docs/api/whiteboard/ "operation/Listwhiteboardsessionsarchivedfiles") | `whiteboard:read:session`, `whiteboard:read:session:admin` |

### Collaborator

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Share a whiteboard to new users or team chat channels.](https://developers.zoom.us/docs/api/whiteboard/ "operation/AddAWhiteboardCollaborator") | `whiteboard:write:collaborator:admin` |
| [Update whiteboard collaborators](https://developers.zoom.us/docs/api/whiteboard/ "operation/UpdateAWhiteboardCollaborator") | `whiteboard:update:collaborator:admin` |
| [Get collaborators of a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/GetAWhiteboardCollaborator") | `whiteboard:read:list_collaborators:admin` |
| [Remove the collaborator from a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/DeleteAWhiteboardCollaborator") | `whiteboard:delete:collaborator:admin` |

### Document

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/GetAWhiteboard") | `whiteboard:read:whiteboard:admin`, `whiteboard:read:whiteboard` |
| [Update whiteboard basic information](https://developers.zoom.us/docs/api/whiteboard/ "operation/UpdateAWhiteboardMetadata") | `whiteboard:update:whiteboard:admin` |
| [Create a new whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/newWhiteboardCreate") | `whiteboard:write:whiteboard` |
| [Delete a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/DeleteAWhiteboard") | `whiteboard:delete:whiteboard:admin`, `whiteboard:delete:whiteboard` |
| [List all whiteboards](https://developers.zoom.us/docs/api/whiteboard/ "operation/ListWhiteboards") | `whiteboard:read:list_whiteboards:admin`, `whiteboard:read:list_whiteboards` |

### Export

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Download whiteboard export](https://developers.zoom.us/docs/api/whiteboard/ "operation/Downloadwhiteboardexport") | `whiteboard:read:export`, `whiteboard:read:export:admin` |
| [Get whiteboard export generation status](https://developers.zoom.us/docs/api/whiteboard/ "operation/Getwhiteboardexportdatagenerationstatus") | `whiteboard:read:export`, `whiteboard:read:export:admin` |
| [Create whiteboard export](https://developers.zoom.us/docs/api/whiteboard/ "operation/Createwhiteboardsexport") | `whiteboard:write:export`, `whiteboard:write:export:admin` |

### File

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Download Imported Whiteboard File](https://developers.zoom.us/docs/api/whiteboard/ "operation/Downloadembeddedwhiteboardfile") | `whiteboard:read:file`, `whiteboard:read:file:admin` |
| [Upload file for whiteboard import](https://developers.zoom.us/docs/api/whiteboard/ "operation/Uploadfileforwhiteboardimport") | `whiteboard:write:file`, `whiteboard:write:file:admin` |

### Import

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get whiteboard import status](https://developers.zoom.us/docs/api/whiteboard/ "operation/GetWhiteboardimportstatus") | `whiteboard:read:import:admin`, `whiteboard:read:import` |
| [Create a new whiteboard by import](https://developers.zoom.us/docs/api/whiteboard/ "operation/CreateWhiteboardImport") | `whiteboard:write:import`, `whiteboard:write:import:admin` |

### Project

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Share a project to new users](https://developers.zoom.us/docs/api/whiteboard/ "operation/Shareaprojecttonewusers") | `whiteboard:write:project_collaborator`, `whiteboard:write:project_collaborator:admin` |
| [Move whiteboards to a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Movewhiteboardstoproject") | `whiteboard:write:project_whiteboard`, `whiteboard:write:project_whiteboard:admin` |
| [Create a new project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Createproject") | `whiteboard:write:project`, `whiteboard:write:project:admin` |
| [Remove whiteboards from a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Removewhiteboardsfromaproject") | `whiteboard:delete:project_whiteboard`, `whiteboard:delete:project_whiteboard:admin` |
| [Remove the collaborator from a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Removethecollaboratorfromaproject") | `whiteboard:delete:project_collaborator:admin`, `whiteboard:delete:project_collaborator` |
| [Delete a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Deleteproject") | `whiteboard:delete:project`, `whiteboard:delete:project:admin` |
| [Update project basic information](https://developers.zoom.us/docs/api/whiteboard/ "operation/Updateproject") | `whiteboard:update:project:admin`, `whiteboard:update:project` |
| [List all projects](https://developers.zoom.us/docs/api/whiteboard/ "operation/Listallprojects") | `whiteboard:read:list_projects:admin`, `whiteboard:read:list_projects` |
| [Get collaborators of a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Getcollaboratorsofaproject") | `whiteboard:read:project_collaborator`, `whiteboard:read:project_collaborator:admin` |
| [Update project collaborators](https://developers.zoom.us/docs/api/whiteboard/ "operation/Updateprojectcollaborators") | `whiteboard:update:project_collaborator`, `whiteboard:update:project_collaborator:admin` |
| [Get a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Getaproject") | `whiteboard:read:project`, `whiteboard:read:project:admin` |

### Settings

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update whiteboard share setting](https://developers.zoom.us/docs/api/whiteboard/ "operation/UpdateAWhiteboardShareSetting") | `whiteboard:update:share_setting:admin`, `whiteboard:update:share_setting` |

## Zoom Account


### Accounts

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Upload virtual background files](https://developers.zoom.us/docs/api/accounts/ "operation/uploadVB") | `account:write:virtual_background_files:master`, `account:write:virtual_background_files:admin` |
| [Upload virtual background files](https://developers.zoom.us/docs/api/accounts/ma/ "operation/uploadVB") | `account:write:virtual_background_files:master` |
| [Update an account's webinar registration settings](https://developers.zoom.us/docs/api/accounts/ "operation/accountSettingsRegistrationUpdate") | `account:update:registration_settings:master` |
| [Update an account's webinar registration settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountSettingsRegistrationUpdate") | `account:update:registration_settings:master` |
| [Get sub account details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/GetSubAccountDetails") | `account:read:sub_account:master`, `account:read:sub_account:admin` |
| [Delete virtual background files](https://developers.zoom.us/docs/api/accounts/ "operation/delVB") | `account:delete:virtual_background_files:master`, `account:delete:virtual_background_files:admin` |
| [Delete virtual background files](https://developers.zoom.us/docs/api/accounts/ma/ "operation/delVB") | `account:delete:virtual_background_files:master` |
| [List sub accounts](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accounts") | `account:read:list_sub_accounts:master` |
| [Get account settings](https://developers.zoom.us/docs/api/accounts/ "operation/accountSettings") | `account:read:settings:admin`, `account:read:settings:master` |
| [Get account settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountSettings") | `account:read:settings:master` |
| [Update account settings](https://developers.zoom.us/docs/api/accounts/ "operation/accountSettingsUpdate") | `account:update:settings:admin`, `account:update:settings:master` |
| [Update account settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountSettingsUpdate") | `account:update:settings:master` |
| [Get an account's webinar registration settings](https://developers.zoom.us/docs/api/accounts/ "operation/accountSettingsRegistration") | `account:read:registration_settings:master` |
| [Get an account's webinar registration settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountSettingsRegistration") | `account:read:registration_settings:master` |
| [Create a sub account](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountCreate") | `account:write:sub_account:master` |
| [Update the account owner](https://developers.zoom.us/docs/api/accounts/ "operation/UpdateTheAccountOwner") | `account:update:owner:master`, `account:update:owner:admin` |
| [Update the account owner](https://developers.zoom.us/docs/api/accounts/ma/ "operation/UpdateTheAccountOwner") | `account:update:owner:master` |
| [Update options](https://developers.zoom.us/docs/api/accounts/ma/ "operation/UpdateOptions") | `account:update:options:master` |
| [Get account's managed domains](https://developers.zoom.us/docs/api/accounts/ "operation/accountManagedDomain") | `account:read:managed_domains:master` |
| [Get account's managed domains](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountManagedDomain") | `account:read:managed_domains:master` |
| [Get account's trusted domains](https://developers.zoom.us/docs/api/accounts/ "operation/accountTrustedDomain") | `account:read:trusted_domains:master` |
| [Get account's trusted domains](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountTrustedDomain") | `account:read:trusted_domains:master` |
| [Disassociate a sub account](https://developers.zoom.us/docs/api/accounts/ma/ "operation/DisassociateASubAccount") | `account:delete:sub_account:master` |
| [Update locked settings](https://developers.zoom.us/docs/api/accounts/ "operation/UpdateLockedSettings") | `account:update:lock_settings:master`, `account:update:lock_settings:admin` |
| [Update locked settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/UpdateLockedSettings") | `account:update:lock_settings:master` |
| [Get locked settings](https://developers.zoom.us/docs/api/accounts/ "operation/getAccountLockSettings") | `account:read:lock_settings:master` |
| [Get locked settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getAccountLockSettings") | `account:read:lock_settings:master` |

### Dashboards

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get top 25 issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardZoomRoomIssue") | `dashboard:read:issues_zoomroom:admin` |
| [Get top 25 issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardZoomRoomIssue") | `dashboard:read:issues_zoomroom:master` |
| [List client meeting satisfaction](https://developers.zoom.us/docs/api/accounts/ "operation/listMeetingSatisfaction") | `dashboard:read:meeting_survey:admin` |
| [List client meeting satisfaction](https://developers.zoom.us/docs/api/accounts/ma/ "operation/listMeetingSatisfaction") | `dashboard:read:meeting_survey:master` |
| [Get webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipantQOS") | `dashboard:read:webinar_participant_qos:admin` |
| [Get webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarParticipantQOS") | `dashboard:read:webinar_participant_qos:master` |
| [Get issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardIssueDetailZoomRoom") | `dashboard:read:issues_zoomroom:admin` |
| [Get issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardIssueDetailZoomRoom") | `dashboard:read:issues_zoomroom:master` |
| [Get zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardClientFeedbackDetail") | `dashboard:read:meeting_feedback:admin` |
| [Get zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardClientFeedbackDetail") | `dashboard:read:meeting_feedback:master` |
| [Get post webinar feedback](https://developers.zoom.us/docs/api/accounts/ "operation/participantWebinarFeedback") | `dashboard:read:post_webinar_feedback:admin` |
| [Get post webinar feedback](https://developers.zoom.us/docs/api/accounts/ma/ "operation/participantWebinarFeedback") | `dashboard:read:post_webinar_feedback:master` |
| [Get post meeting feedback](https://developers.zoom.us/docs/api/accounts/ "operation/participantFeedback") | `dashboard:read:post_meeting_feedback:admin` |
| [Get post meeting feedback](https://developers.zoom.us/docs/api/accounts/ma/ "operation/participantFeedback") | `dashboard:read:post_meeting_feedback:master` |
| [List meetings](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetings") | `dashboard:read:list_meetings:admin` |
| [List meetings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetings") | `dashboard:read:list_meetings:master` |
| [Get Zoom Rooms details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardZoomRoom") | `dashboard:read:zoomroom:admin` |
| [Get Zoom Rooms details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardZoomRoom") | `dashboard:read:zoomroom:master` |
| [Get webinar participants](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipants") | `dashboard:read:list_webinar_participants:admin` |
| [Get webinar participants](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarParticipants") | `dashboard:read:list_webinar_participants:master` |
| [Get top 25 Zoom Rooms with issues](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardIssueZoomRoom") | `dashboard:read:list_zoomrooms:admin` |
| [Get top 25 Zoom Rooms with issues](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardIssueZoomRoom") | `dashboard:read:list_zoomrooms:master` |
| [List Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardZoomRooms") | `dashboard:read:list_zoomrooms:admin` |
| [List Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardZoomRooms") | `dashboard:read:list_zoomrooms:master` |
| [Get webinar details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarDetail") | `dashboard:read:webinar:admin` |
| [Get webinar details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarDetail") | `dashboard:read:webinar:master` |
| [List webinars](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinars") | `dashboard:read:list_webinars:admin` |
| [List webinars](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinars") | `dashboard:read:list_webinars:master` |
| [List Zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardClientFeedback") | `dashboard:read:list_meetings_feedback:admin` |
| [List Zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardClientFeedback") | `dashboard:read:list_meetings_feedback:master` |
| [Get meeting quality scores](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardQuality") | `dashboard:read:meeting_quality_score:admin` |
| [Get meeting quality scores](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardQuality") | `dashboard:read:meeting_quality_score:master` |
| [List webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipantsQOS") | `dashboard:read:list_webinar_participants_qos:admin` |
| [List webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarParticipantsQOS") | `dashboard:read:list_webinar_participants_qos:master` |
| [List meeting participants QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipantsQOS") | `dashboard:read:list_meeting_participants_qos:admin` |
| [List meeting participants QoS](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingParticipantsQOS") | `dashboard:read:list_meeting_participants_qos:master` |
| [Get CRC port usage](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardCRC") | `dashboard:read:crc_port_usage:admin` |
| [Get CRC port usage](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardCRC") | `dashboard:read:crc_port_usage:master` |
| [List the client versions](https://developers.zoom.us/docs/api/accounts/ "operation/getClientVersions") | `dashboard:read:client_versions:admin` |
| [List the client versions](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getClientVersions") | `dashboard:read:client_versions:master` |
| [Get webinar sharing/recording details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipantShare") | `dashboard:read:webinar_sharing:admin` |
| [Get webinar sharing/recording details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarParticipantShare") | `dashboard:read:webinar_sharing:master` |
| [List meeting participants](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipants") | `dashboard:read:list_meeting_participants:admin` |
| [List meeting participants](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingParticipants") | `dashboard:read:list_meeting_participants:master` |
| [Get chat metrics](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardChat") | `dashboard:read:chat:admin` |
| [Get chat metrics](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardChat") | `dashboard:read:chat:master` |
| [Get meeting sharing/recording details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipantShare") | `dashboard:read:meeting_sharing:admin` |
| [Get meeting sharing/recording details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingParticipantShare") | `dashboard:read:meeting_sharing:master` |
| [Get meeting participant QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipantQOS") | `dashboard:read:meeting_participant_qos:admin` |
| [Get meeting participant QoS](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingParticipantQOS") | `dashboard:read:meeting_participant_qos:master` |
| [Get meeting details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingDetail") | `dashboard:read:meeting:admin` |
| [Get meeting details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingDetail") | `dashboard:read:meeting:master` |

### Data Requests

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get download link for data access request file](https://developers.zoom.us/docs/api/accounts/ "operation/DownloadfilesfromDataRequest") | `data_request:read:download:admin` |
| [Cancel data deletion request](https://developers.zoom.us/docs/api/accounts/ "operation/CancelDataRequest") | `data_request:delete:request:admin` |
| [List downloadable files for export data request](https://developers.zoom.us/docs/api/accounts/ "operation/GetDownloadableFilesforDataRequest") | `data_request:read:download:admin` |
| [List data request history](https://developers.zoom.us/docs/api/accounts/ "operation/GetDataRequestsHistory") | `data_request:read:history:admin` |
| [Create data (export/deletion) request](https://developers.zoom.us/docs/api/accounts/ "operation/CreateDataAccessRequest") | `data_request:write:request:admin` |

### Information Barriers

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Remove an Information Barrier policy](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersDelete") | `information_barrier:delete:policy:admin` |
| [Remove an Information Barrier policy](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersDelete") | `information_barrier:delete:policy:master` |
| [Update an Information Barriers policy](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersUpdate") | `information_barrier:update:policy:admin` |
| [Update an Information Barriers policy](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersUpdate") | `information_barrier:update:policy:master` |
| [Get an Information Barrier policy by ID](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersGet") | `information_barrier:read:policy:admin` |
| [Get an Information Barrier policy by ID](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersGet") | `information_barrier:read:policy:master` |
| [List information Barrier policies](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersList") | `information_barrier:read:list_policies:admin` |
| [List information Barrier policies](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersList") | `information_barrier:read:list_policies:master` |
| [Create an Information Barrier policy](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersCreate") | `information_barrier:write:policy:admin` |
| [Create an Information Barrier policy](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersCreate") | `information_barrier:write:policy:master` |

### Roles

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Unassign a role](https://developers.zoom.us/docs/api/accounts/ "operation/roleMemberDelete") | `role:delete:member`, `role:delete:member:admin` |
| [Unassign a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/roleMemberDelete") | `role:delete:member:master` |
| [List roles](https://developers.zoom.us/docs/api/accounts/ "operation/roles") | `role:read:list_roles`, `role:read:list_roles:admin` |
| [List roles](https://developers.zoom.us/docs/api/accounts/ma/ "operation/roles") | `role:read:list_roles:master` |
| [Update role information](https://developers.zoom.us/docs/api/accounts/ "operation/updateRole") | `role:update:role`, `role:update:role:admin` |
| [Update role information](https://developers.zoom.us/docs/api/accounts/ma/ "operation/updateRole") | `role:update:role:master` |
| [Delete a role](https://developers.zoom.us/docs/api/accounts/ "operation/deleteRole") | `role:delete:role`, `role:delete:role:admin` |
| [Delete a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/deleteRole") | `role:delete:role:master` |
| [Get role information](https://developers.zoom.us/docs/api/accounts/ "operation/getRoleInformation") | `role:read:role`, `role:read:role:admin` |
| [Get role information](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getRoleInformation") | `role:read:role:master` |
| [List members in a role](https://developers.zoom.us/docs/api/accounts/ "operation/roleMembers") | `role:read:list_members`, `role:read:list_members:admin` |
| [List members in a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/roleMembers") | `role:read:list_members:master` |
| [Create a role](https://developers.zoom.us/docs/api/accounts/ "operation/createRole") | `role:write:role`, `role:write:role:admin` |
| [Create a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/createRole") | `role:write:role:master` |
| [Assign a role](https://developers.zoom.us/docs/api/accounts/ "operation/AddRoleMembers") | `role:write:member`, `role:write:member:admin` |
| [Assign a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/AddRoleMembers") | `role:write:member:master` |

### Survey Management

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get survey info](https://developers.zoom.us/docs/api/accounts/ "operation/getSurveyInfo") | `survey_management:read:survey:admin` |
| [Get survey info](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getSurveyInfo") | `survey_management:read:survey:master` |
| [Get survey instances](https://developers.zoom.us/docs/api/accounts/ "operation/getSurveyInstancesInfo") | `survey_management:read:list_survey_instances:admin` |
| [Get survey instances](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getSurveyInstancesInfo") | `survey_management:read:list_survey_instances:master` |
| [Get survey answers](https://developers.zoom.us/docs/api/accounts/ "operation/getSurveyAnswers") | `survey_management:read:list_survey_answers:admin` |
| [Get survey answers](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getSurveyAnswers") | `survey_management:read:list_survey_answers:master` |
| [Get surveys](https://developers.zoom.us/docs/api/accounts/ "operation/getAccountSurveys") | `survey_management:read:list_surveys:admin` |
| [Get surveys](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getAccountSurveys") | `survey_management:read:list_surveys:master` |

## Zoom Auto Dialer


### Prospect Management

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Next OAuth error messages](https://developers.zoom.us/docs/integrations/oauth-error-messages/) | `zoom_auto_dialer:update:prospects:admin` |

## Zoom Billing


### Billing

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Cancel a base plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/CancelABasePlan") | `billing:update:cancel_plan:master` |
| [Download subaccounts' billing invoice reports](https://developers.zoom.us/docs/api/billing/ma/ "operation/downloadBillingInvoiceReport") | `billing:read:download_invoice_reports:master` |
| [Download an invoice file](https://developers.zoom.us/docs/api/billing/ma/ "operation/downloadInvoicePDF") | `billing:read:download_invoice_file:master` |
| [Get account plan information](https://developers.zoom.us/docs/api/billing/ma/ "operation/GetAccountPlanInformation") | `billing:read:plan_information:master`, `billing:read:plan_information:admin` |
| [Update billing information](https://developers.zoom.us/docs/api/billing/ma/ "operation/UpdateBillingInformation") | `billing:update:billing_information:master` |
| [List upcoming renewal accounts](https://developers.zoom.us/docs/api/billing/ma/ "operation/Getupcomingrenewalaccounts") | `billing:read:list_upcoming_renewal_accounts:master` |
| [Update a base plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/UpdateABasePlan") | `billing:update:plan:master` |
| [Get invoice details](https://developers.zoom.us/docs/api/billing/ma/ "operation/GetInvoiceDetails") | `billing:read:invoice_details:master`, `billing:read:invoice_details:admin` |
| [Update an account's additional plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/UpdateAnAccount'sAdditionalPlan") | `billing:update:additional_plans:master` |
| [Get billing information](https://developers.zoom.us/docs/api/billing/ma/ "operation/GetBillingInformation") | `billing:read:billing_information:master`, `billing:read:billing_information:admin` |
| [List billing invoices](https://developers.zoom.us/docs/api/billing/ma/ "operation/ListBillingInvoices") | `billing:read:list_invoices:master`, `billing:read:list_invoices:admin` |
| [Get plan usage](https://developers.zoom.us/docs/api/billing/ma/ "operation/GetPlanUsage") | `billing:read:plan_usage:master`, `billing:read:plan_usage:admin` |
| [Subscribe subaccount to an additional plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/SubscribeAccountToAnAdditionalPlan") | `billing:write:subscribe_additional_plans:master` |
| [Cancel additional plans](https://developers.zoom.us/docs/api/billing/ma/ "operation/CancelAdditionalPlans") | `billing:update:cancel_additional_plans:master` |
| [Download an invoice file (v2)](https://developers.zoom.us/docs/api/billing/ma/ "operation/downloadInvoicePDFFile") | `billing:read:download_invoice_file:master` |
| [Delete subaccounts' billing invoice report](https://developers.zoom.us/docs/api/billing/ma/ "operation/deleteBillingInvoiceReport") | `billing:delete:invoice_report:master` |
| [Subscribe an account to a plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/SubscribeAccountToAPlan") | `billing:write:subscribe_plan:master` |

## Zoom Calendar


### acl

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create a new ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Insertacl") | `calendar:write:acl`, `calendar:write:acl:admin` |
| [Delete an existing ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Deleteacl") | `calendar:delete:acl`, `calendar:delete:acl:admin` |
| [Update the specified ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Patchacl") | `calendar:update:acl`, `calendar:update:acl:admin` |
| [List ACL rules of specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Listacl") | `calendar:read:list_acl`, `calendar:read:list_acl:admin` |
| [Get the specified ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Getacl") | `calendar:read:acl`, `calendar:read:acl:admin` |

### calendar list

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Insert an existing calendar to the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/InsertcalendarList") | `calendar:write:calendar_list` |
| [Delete an existing calendar from the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/DeletecalendarList") | `calendar:delete:calendar_list` |
| [List the calendars in the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/ListcalendarList") | `calendar:read:list_calendar_lists` |
| [Update an existing calendar in the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/PatchcalendarList") | `calendar:update:calendar_list` |
| [Get a specified calendar from the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/GetcalendarList") | `calendar:read:calendar_list` |

### calendars

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Getcalendar") | `calendar:read:calendar`, `calendar:read:calendar:admin` |
| [Delete a calendar owned by a user](https://developers.zoom.us/docs/api/calendar/ "operation/Deletecalendar") | `calendar:delete:calendar`, `calendar:delete:calendar:admin` |
| [Create a new secondary calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Insertcalendar") | `calendar:write:calendar`, `calendar:write:calendar:admin` |
| [Update the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Patchcalendar") | `calendar:update:calendar`, `calendar:update:calendar:admin` |

### colors

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get the color definitions for calendars and events](https://developers.zoom.us/docs/api/calendar/ "operation/Getcolor") | `calendar:read:color`, `calendar:read:color:admin` |

### events

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Quick add an event to the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Quickaddevent") | `calendar:write:quick_add_event`, `calendar:write:quick_add_event:admin` |
| [Move the specified event from a calendar to another specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Moveevent") | `calendar:write:move_event`, `calendar:write:move_event:admin` |
| [Get the specified event on the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Getevent") | `calendar:read:event`, `calendar:read:event:admin` |
| [Update the specified event on the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Patchevent") | `calendar:update:event`, `calendar:update:event:admin` |
| [Import event to the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Importevent") | `calendar:write:import_event`, `calendar:write:import_event:admin` |
| [List events on the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Listevent") | `calendar:read:list_events`, `calendar:read:list_events:admin` |
| [Insert a new event to the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Insertevent") | `calendar:write:event`, `calendar:write:event:admin` |
| [List all instances of the specified recurring event](https://developers.zoom.us/docs/api/calendar/ "operation/Instanceevent") | `calendar:read:instance_event`, `calendar:read:instance_event:admin` |
| [Delete an existing event from the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Deleteevent") | `calendar:delete:event`, `calendar:delete:event:admin` |

### freebusy

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Query freebusy information for a set of calendars](https://developers.zoom.us/docs/api/calendar/ "operation/Queryfreebusy") | `calendar:read:list_events`, `calendar:read:list_events:admin` |

### settings

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get the specified user calendar settings of the authenticated user](https://developers.zoom.us/docs/api/calendar/ "operation/Getsetting") | `calendar:read:setting` |
| [List all user calendar settings of the authenticated user](https://developers.zoom.us/docs/api/calendar/ "operation/Listsettings") | `calendar:read:list_settings` |
| [Patch the specified user calendar settings of the authenticated user](https://developers.zoom.us/docs/api/calendar/ "operation/Patchsetting") | `calendar:update:setting`, `calendar:update:setting:admin` |

## Zoom Clips


### Clips

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List all clips](https://developers.zoom.us/docs/api/clips/ "operation/GetUserClips") | `clips:read:list_user_clips`, `clips:read:list_user_clips:admin` |
| [List all clips](https://developers.zoom.us/docs/api/clips/ma/ "operation/GetUserClips") | `clips:read:list_user_clips:master` |

### Collaborator

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Remove the collaborator from a clip](https://developers.zoom.us/docs/api/clips/ "operation/DeleteCollaborator") | `clips:delete:collaborators`, `clips:delete:collaborators:admin` |
| [Get collaborators of a clip](https://developers.zoom.us/docs/api/clips/ "operation/GetClipCollaborators") | `clips:read:list_collaborator`, `clips:read:list_collaborator:admin` |

### Comment

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List clip comments](https://developers.zoom.us/docs/api/clips/ "operation/Listclipcomments") | `clips:read:list_comments`, `clips:read:list_comments:admin` |
| [Delete a comment](https://developers.zoom.us/docs/api/clips/ "operation/Deleteacomment") | `clips:delete:comment`, `clips:delete:comment:admin` |

### Download

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Download a clip](https://developers.zoom.us/docs/api/clips/ "operation/downloadClip") | `clips:read:download_clip`, `clips:read:download_clip:admin` |

### Single

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete a clip(soft delete)](https://developers.zoom.us/docs/api/clips/ "operation/DeleteClip") | `clips:delete:clip`, `clips:delete:clip:admin` |
| [Get a clip](https://developers.zoom.us/docs/api/clips/ "operation/GetClipById") | `clips:read:clip`, `clips:read:clip:admin` |

### Transfer

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Transfer task status check](https://developers.zoom.us/docs/api/clips/ "operation/Transfertaskstatuscheck") | `clips:read:transfer_task_status:admin` |
| [Transfer clips owner](https://developers.zoom.us/docs/api/clips/ "operation/Transferclipsowner") | `clips:write:transfer_owner:admin` |

## Zoom Commerce


### Account Management

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get the list of all accounts associated with a Zoom Partner/Sub-Reseller, by the account type](https://developers.zoom.us/docs/api/commerce/ "operation/getAllAccounts") | `zoom_commerce:read:account:admin` |
| [Get the account details for a Zoom Partner/Subreseller/End Customer](https://developers.zoom.us/docs/api/commerce/ "operation/getAccountDetails") | `zoom_commerce:read:account:admin` |
| [Create an end customer account](https://developers.zoom.us/docs/api/commerce/ "operation/createAccount") | `zoom_commerce:write:sub_account:admin` |
| [Add contacts to an existing end customer or your own account.](https://developers.zoom.us/docs/api/commerce/ "operation/addAccountContact") | `zoom_commerce:update:account:admin` |

### Billing

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Gets the PDF document for the billing document ID](https://developers.zoom.us/docs/api/commerce/ "operation/downloadBillingDoc") | `zoom_commerce:read:billing_documents:admin` |
| [Gets all billing documents for a distributor or a reseller](https://developers.zoom.us/docs/api/commerce/ "operation/getAllBillingDocs") | `zoom_commerce:read:billing_documents:admin` |
| [Get detailed information about a specific invoice for a distributor or a reseller](https://developers.zoom.us/docs/api/commerce/ "operation/getInvoiceDetail") | `zoom_commerce:read:billing_documents:admin` |

### Deal Registration

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Gets details of a deal registration by the deal registration](https://developers.zoom.us/docs/api/commerce/ "operation/getDealRegDetails") | `zoom_commerce:read:deal_registration:admin` |
| [Retrieves all valid Zoom Campaigns which a deal registration can be associated with.](https://developers.zoom.us/docs/api/commerce/ "operation/getCampaigns") | `zoom_commerce:read:deal_registration:admin` |
| [Creates a new deal registration for a partner](https://developers.zoom.us/docs/api/commerce/ "operation/createDealReg") | `zoom_commerce:write:deal_registration:admin` |
| [Updates an existing deal registration](https://developers.zoom.us/docs/api/commerce/ "operation/Updatesanexistingdealregistration") | `zoom_commerce:write:deal_registration:admin` |
| [Gets all valid Deal Registrations for a partner](https://developers.zoom.us/docs/api/commerce/ "operation/getAllDealRegs") | `zoom_commerce:read:deal_registration:admin` |

### Order

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Preview delta order metrics and subscriptions in an order](https://developers.zoom.us/docs/api/commerce/ "operation/createOrderPreview") | `zoom_commerce:write:order:admin` |
| [Get order details by order reference ID](https://developers.zoom.us/docs/api/commerce/ "operation/getOrderDetails") | `zoom_commerce:read:order:admin` |
| [Create a subscription order for a Zoom partner](https://developers.zoom.us/docs/api/commerce/ "operation/createOrder") | `zoom_commerce:write:order:admin` |
| [Gets all orders for a Zoom partner.](https://developers.zoom.us/docs/api/commerce/ "operation/getAllOrders") | `zoom_commerce:read:order:admin` |

### Platform

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Gets details of all files associated with a quote or deal registration](https://developers.zoom.us/docs/api/commerce/ "operation/allFileDetails") | `zoom_commerce:read:file:admin` |
| [Download a file associated with a quote or deal registration.](https://developers.zoom.us/docs/api/commerce/ "operation/downloadFile.") | `zoom_commerce:read:file:admin` |
| [Upload an attachment pdf file in context of a deal registration or quote](https://developers.zoom.us/docs/api/commerce/ "operation/uploadFile") | `zoom_commerce:write:file:admin` |

### Product Catalog

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Gets the details for a Zoom product or offer.](https://developers.zoom.us/docs/api/commerce/ "operation/getOfferDetail") | `zoom_commerce:read:product_catalog:admin` |
| [Gets the pricebook in a downloadable file](https://developers.zoom.us/docs/api/commerce/ "operation/downloadPricebook") | `zoom_commerce:read:product_catalog:admin` |
| [Gets Zoom Product Catalog for a Zoom Partner](https://developers.zoom.us/docs/api/commerce/ "operation/getOffers") | `zoom_commerce:read:product_catalog:admin` |

### Quote

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Gets all quotes for a Zoom partner](https://developers.zoom.us/docs/api/commerce/ "operation/getAllQuotes") | `zoom_commerce:read:quote:admin` |
| [Preview delta quote metrics and subscriptions in a quote](https://developers.zoom.us/docs/api/commerce/ "operation/createQuotePreview") | `zoom_commerce:write:quote:admin` |
| [Submits a subscription quote for provisioning](https://developers.zoom.us/docs/api/commerce/ "operation/provisionQuote") | `zoom_commerce:write:quote:admin` |
| [Update a subscription quote for a Zoom partner](https://developers.zoom.us/docs/api/commerce/ "operation/updateQuote") | `zoom_commerce:write:quote:admin` |
| [Create a subscription quote for a Zoom Partner](https://developers.zoom.us/docs/api/commerce/ "operation/createQuote") | `zoom_commerce:write:quote:admin` |
| [Get quote details by quote reference ID](https://developers.zoom.us/docs/api/commerce/ "operation/getQuoteDetails") | `zoom_commerce:read:quote:admin` |

### Subscription

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Gets subscription details for a given subscription number](https://developers.zoom.us/docs/api/commerce/ "operation/getSubscriptionDetails") | `zoom_commerce:read:subscription:admin` |
| [Get trial details for an end customer by their Zoom account number or the trial ID](https://developers.zoom.us/docs/api/commerce/ "operation/getTrialDetails") | `zoom_commerce:read:subscription:admin` |
| [Gets paid subscriptions for a Zoom partner.](https://developers.zoom.us/docs/api/commerce/ "operation/getAllSubscriptions") | `zoom_commerce:read:subscription:admin` |
| [Get trial subscriptions for a Zoom partner](https://developers.zoom.us/docs/api/commerce/ "operation/getAllTrialSubscriptions") | `zoom_commerce:read:subscription:admin` |
| [Gets subscription changes/versions for a given subscription number.](https://developers.zoom.us/docs/api/commerce/ "operation/getSubscriptionVersions") | `zoom_commerce:read:subscription:admin` |

## Zoom Events


### Attendee Actions

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update event attendee actions](https://developers.zoom.us/docs/api/events/ "operation/UpdateEventAttendeeActions") | `zoom_events:update:batch_attendee_actions`, `zoom_events:update:batch_attendee_actions:admin` |
| [List event attendee actions](https://developers.zoom.us/docs/api/events/ "operation/ListEventAttendeeActions") | `zoom_events:read:list_attendee_actions`, `zoom_events:read:list_attendee_actions:admin` |
| [List session attendee actions](https://developers.zoom.us/docs/api/events/ "operation/ListSessionAttendeeActions") | `zoom_events:read:list_session_attendee_actions`, `zoom_events:read:list_session_attendee_actions:admin` |
| [Update session attendee actions](https://developers.zoom.us/docs/api/events/ "operation/UpdateSessionAttendeeActions") | `zoom_events:update:batch_session_attendee_actions`, `zoom_events:update:batch_session_attendee_actions:admin` |

### Co Editors

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add or remove event co-editors](https://developers.zoom.us/docs/api/events/ "operation/coeditoractions") | `zoom_events:write:coeditor`, `zoom_events:write:coeditor:admin` |
| [List coeditors](https://developers.zoom.us/docs/api/events/ "operation/getCoEditors") | `zoom_events:read:list_coeditors`, `zoom_events:read:list_coeditors:admin` |

### Emails

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List event emails sent status](https://developers.zoom.us/docs/api/events/ "operation/listEmailSentStatuses") | `zoom_events:read:list_emails_status`, `zoom_events:read:list_emails_status:admin` |
| [List event email types](https://developers.zoom.us/docs/api/events/ "operation/listEmailTypes") | `zoom_events:read:list_email_types`, `zoom_events:read:list_email_types:admin` |

### Event Access

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List event access links](https://developers.zoom.us/docs/api/events/ "operation/getEventAccessLinks") | `zoom_events:read:list_access_links`, `zoom_events:read:list_access_links:admin` |
| [Get event access link](https://developers.zoom.us/docs/api/events/ "operation/GetEventAccessLink") | `zoom_events:read:access_links`, `zoom_events:read:access_links:admin` |
| [Update event access](https://developers.zoom.us/docs/api/events/ "operation/updateEventAccess") | `zoom_events:update:access_links`, `zoom_events:update:access_links:admin` |
| [Delete event access link](https://developers.zoom.us/docs/api/events/ "operation/deleteEventAccessLink") | `zoom_events:delete:access_links`, `zoom_events:delete:access_links:admin` |
| [Create event access link](https://developers.zoom.us/docs/api/events/ "operation/createEventAccessLink") | `zoom_events:write:access_links`, `zoom_events:write:access_links:admin` |

### Events

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List events](https://developers.zoom.us/docs/api/events/ "operation/getEvents") | `zoom_events:read:list_events`, `zoom_events:read:list_events:admin` |
| [Get an event](https://developers.zoom.us/docs/api/events/ "operation/getEventInfo") | `zoom_events:read:event`, `zoom_events:read:event:admin` |
| [Delete an event](https://developers.zoom.us/docs/api/events/ "operation/deleteEvent") | `zoom_events:delete:event`, `zoom_events:delete:event:admin` |
| [Event actions](https://developers.zoom.us/docs/api/events/ "operation/EventActions") | `zoom_events:write:event`, `zoom_events:write:event:admin` |
| [Update an event](https://developers.zoom.us/docs/api/events/ "operation/updateEvent") | `zoom_events:update:event`, `zoom_events:update:event:admin` |
| [Create an event](https://developers.zoom.us/docs/api/events/ "operation/createEvent") | `zoom_events:write:event`, `zoom_events:write:event:admin` |

### Exhibitors

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create an exhibitor](https://developers.zoom.us/docs/api/events/ "operation/createExhibitor") | `zoom_events:write:exhibitor`, `zoom_events:write:exhibitor:admin` |
| [List exhibitors](https://developers.zoom.us/docs/api/events/ "operation/getExhibitors") | `zoom_events:read:list_exhibitors`, `zoom_events:read:list_exhibitors:admin` |
| [Update exhibitor for an event](https://developers.zoom.us/docs/api/events/ "operation/updateExhibitor") | `zoom_events:update:exhibitor`, `zoom_events:update:exhibitor:admin` |
| [Delete an exhibitor](https://developers.zoom.us/docs/api/events/ "operation/deleteExhibitor") | `zoom_events:delete:exhibitor`, `zoom_events:delete:exhibitor:admin` |
| [List sponsor tiers](https://developers.zoom.us/docs/api/events/ "operation/ListSponsorTiers") | `zoom_events:read:list_sponsor_tiers`, `zoom_events:read:list_sponsor_tiers:admin` |
| [Get an exhibitor](https://developers.zoom.us/docs/api/events/ "operation/getExhibitorInfo") | `zoom_events:read:exhibitor`, `zoom_events:read:exhibitor:admin` |

### Files

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Initiate and complete the multipart file upload](https://developers.zoom.us/docs/api/events/ "operation/initiateAndCompleteAEventMultipartUpload.") | `zoom_events:write:file_upload`, `zoom_events:write:file_upload:admin` |
| [Upload events multipart files](https://developers.zoom.us/docs/api/events/ "operation/uploadMultipartEventFile") | `zoom_events:write:file_upload`, `zoom_events:write:file_upload:admin` |
| [Upload events file](https://developers.zoom.us/docs/api/events/ "operation/uploadEventFile") | `zoom_events:write:file_upload`, `zoom_events:write:file_upload:admin` |

### Hubs

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Creates a new hub host](https://developers.zoom.us/docs/api/events/ "operation/createHubHost") | `zoom_events:write:hub_host`, `zoom_events:write:hub_host:admin` |
| [List hub Hosts](https://developers.zoom.us/docs/api/events/ "operation/gethubhostList") | `zoom_events:read:list_hub_hosts`, `zoom_events:read:list_hub_hosts:admin` |
| [List hub videos](https://developers.zoom.us/docs/api/events/ "operation/ListHubVideos") | `zoom_events:read:list_hub_videos`, `zoom_events:read:list_hub_videos:admin` |
| [Remove hub host](https://developers.zoom.us/docs/api/events/ "operation/deleteHubHost") | `zoom_events:delete:hub_host`, `zoom_events:delete:hub_host:admin` |
| [List hubs](https://developers.zoom.us/docs/api/events/ "operation/getHubList") | `zoom_events:read:list_hubs`, `zoom_events:read:list_hubs:admin` |

### Registrants

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List registrants](https://developers.zoom.us/docs/api/events/ "operation/getRegistrants") | `zoom_events:read:list_registrants`, `zoom_events:read:list_registrants:admin` |
| [List session attendees](https://developers.zoom.us/docs/api/events/ "operation/getSessionAttendeeList") | `zoom_events:read:list_session_attendees`, `zoom_events:read:list_session_attendees:admin` |

### Reports

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get VOD channel registration report](https://developers.zoom.us/docs/api/events/ "operation/VodChannelReigistration") | `zoom_events:read:vod_registrations`, `zoom_events:read:vod_registrations:admin` |
| [Get event survey report](https://developers.zoom.us/docs/api/events/ "operation/EventSurveyReportApi") | `zoom_events:read:list_session_surveys`, `zoom_events:read:list_session_surveys:admin` |
| [Get session attendance report](https://developers.zoom.us/docs/api/events/ "operation/SessionAttendanceReport") | `zoom_events:read:session_attendance`, `zoom_events:read:session_attendance:admin` |
| [Get chat transcripts report](https://developers.zoom.us/docs/api/events/ "operation/ChatTranscriptsReport") | `zoom_events:read:chat_transcripts`, `zoom_events:read:chat_transcripts:admin` |
| [Get custom report](https://developers.zoom.us/docs/api/events/ "operation/getCustomEventReport") | `zoom_events:read:custom_report`, `zoom_events:read:custom_report:admin` |
| [Get event registrations report](https://developers.zoom.us/docs/api/events/ "operation/EventRegistrationsReport") | `zoom_events:read:event_registration`, `zoom_events:read:event_registration:admin` |
| [Get event attendance (Live or Lobby) report](https://developers.zoom.us/docs/api/events/ "operation/EventAttendanceReport") | `zoom_events:read:event_attendance`, `zoom_events:read:event_attendance:admin` |

### Sessions

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List sessions](https://developers.zoom.us/docs/api/events/ "operation/getEventSessionList") | `zoom_events:read:list_sessions`, `zoom_events:read:list_sessions:admin` |
| [List session reservations](https://developers.zoom.us/docs/api/events/ "operation/ListSessionReservations") | `zoom_events:read:list_session_reservations`, `zoom_events:read:list_session_reservations:admin` |
| [Add session reservations](https://developers.zoom.us/docs/api/events/ "operation/AddSessionReservations") | `zoom_events:write:session_reservations`, `zoom_events:write:session_reservations:admin` |
| [Update a session](https://developers.zoom.us/docs/api/events/ "operation/updateEventSession") | `zoom_events:update:session`, `zoom_events:update:session:admin` |
| [Get the session information](https://developers.zoom.us/docs/api/events/ "operation/getEventSessionInfo") | `zoom_events:read:session`, `zoom_events:read:session:admin` |
| [Create a session](https://developers.zoom.us/docs/api/events/ "operation/createEventSession") | `zoom_events:write:session`, `zoom_events:write:session:admin` |
| [List session polls](https://developers.zoom.us/docs/api/events/ "operation/getSessionPolls") | `zoom_events:read:list_session_polls`, `zoom_events:read:list_session_polls:admin` |
| [Get session livestream configuration](https://developers.zoom.us/docs/api/events/ "operation/getSessionLivestreamConfiguration") | `zoom_events:read:session_livestream_config`, `zoom_events:read:session_livestream_config:admin` |
| [Delete session reservations](https://developers.zoom.us/docs/api/events/ "operation/DeleteSessionReservations") | `zoom_events:delete:session_reservations`, `zoom_events:delete:session_reservations:admin` |
| [Update session livestream configuration](https://developers.zoom.us/docs/api/events/ "operation/UpdateSessionLivestreamConfiguration") | `zoom_events:update:session_livestream_config`, `zoom_events:update:session_livestream_config:admin` |
| [List session interpreters](https://developers.zoom.us/docs/api/events/ "operation/getSessionInterpreterList") | `zoom_events:read:list_session_interpreters`, `zoom_events:read:list_session_interpreters:admin` |
| [Delete a session](https://developers.zoom.us/docs/api/events/ "operation/deleteEventSession") | `zoom_events:delete:session`, `zoom_events:delete:session:admin` |
| [Create or update session polls](https://developers.zoom.us/docs/api/events/ "operation/updateSessionPolls") | `zoom_events:update:session_poll`, `zoom_events:update:session_poll:admin` |
| [Get ticket session join token by Event ID and Session ID](https://developers.zoom.us/docs/api/events/ "operation/getSessionJoinToken") | `zoom_events:read:session_token`, `zoom_events:read:session_token:admin` |
| [Create or update session interpreters](https://developers.zoom.us/docs/api/events/ "operation/updateSessionInterpreters") | `zoom_events:update:session_interpreter`, `zoom_events:update:session_interpreter:admin` |

### Speakers

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List speakers](https://developers.zoom.us/docs/api/events/ "operation/getSpeakers") | `zoom_events:read:list_speakers`, `zoom_events:read:list_speakers:admin` |
| [Get a speaker](https://developers.zoom.us/docs/api/events/ "operation/getSpeaker") | `zoom_events:read:speaker`, `zoom_events:read:speaker:admin` |
| [Create a speaker](https://developers.zoom.us/docs/api/events/ "operation/createSpeaker") | `zoom_events:write:speaker`, `zoom_events:write:speaker:admin` |
| [Delete a speaker](https://developers.zoom.us/docs/api/events/ "operation/deleteSpeaker") | `zoom_events:delete:speaker`, `zoom_events:delete:speaker:admin` |
| [Update a speaker](https://developers.zoom.us/docs/api/events/ "operation/updateSpeaker") | `zoom_events:update:speaker`, `zoom_events:update:speaker:admin` |

### Ticket Types

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List ticket types](https://developers.zoom.us/docs/api/events/ "operation/getEventTicketTypes") | `zoom_events:read:list_ticket_types`, `zoom_events:read:list_ticket_types:admin` |
| [Update registration questions for ticket type](https://developers.zoom.us/docs/api/events/ "operation/updateRegistrationQuestionsForTicketType") | `zoom_events:update:registraion_question`, `zoom_events:update:registraion_question:admin` |
| [Delete a ticket type](https://developers.zoom.us/docs/api/events/ "operation/deleteEventTicketType") | `zoom_events:delete:ticket_type`, `zoom_events:delete:ticket_type:admin` |
| [Update ticket type for an event](https://developers.zoom.us/docs/api/events/ "operation/updateTicketType") | `zoom_events:update:ticket_type`, `zoom_events:update:ticket_type:admin` |
| [List registration questions for ticket type](https://developers.zoom.us/docs/api/events/ "operation/getRegistrationQuestionsForTicketType") | `zoom_events:read:list_registration_questions`, `zoom_events:read:list_registration_questions:admin` |
| [Create an event ticket type](https://developers.zoom.us/docs/api/events/ "operation/createTicketType") | `zoom_events:write:ticket_type`, `zoom_events:write:ticket_type:admin` |
| [Update registration questions for an event](https://developers.zoom.us/docs/api/events/ "operation/updateRegistrationQuestionsForEvent") | `zoom_events:update:registraion_question`, `zoom_events:update:registraion_question:admin` |
| [List registration questions for an event](https://developers.zoom.us/docs/api/events/ "operation/getRegistrationQuestionsForEvent") | `zoom_events:read:list_registration_questions`, `zoom_events:read:list_registration_questions:admin` |

### Tickets

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update ticket](https://developers.zoom.us/docs/api/events/ "operation/Updateticket") | `zoom_events:write:ticket`, `zoom_events:write:ticket:admin` |
| [Create tickets](https://developers.zoom.us/docs/api/events/ "operation/createTickets") | `zoom_events:write:ticket`, `zoom_events:write:ticket:admin` |
| [Get a ticket](https://developers.zoom.us/docs/api/events/ "operation/getTicketDetails") | `zoom_events:read:ticket`, `zoom_events:read:ticket:admin` |
| [Delete a ticket](https://developers.zoom.us/docs/api/events/ "operation/deleteTicket") | `zoom_events:delete:ticket`, `zoom_events:delete:ticket:admin` |
| [List tickets](https://developers.zoom.us/docs/api/events/ "operation/getTickets") | `zoom_events:read:list_tickets`, `zoom_events:read:list_tickets:admin` |

### Video On-Demand

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [VOD channel actions](https://developers.zoom.us/docs/api/events/ "operation/vodChannelActions") | `zoom_events:update:vod_channel`, `zoom_events:update:vod_channel:admin` |
| [List VOD channel videos](https://developers.zoom.us/docs/api/events/ "operation/ListVODChannelVideos") | `zoom_events:read:list_vod_channel_videos`, `zoom_events:read:list_vod_channel_videos:admin` |
| [Delete VOD Channel](https://developers.zoom.us/docs/api/events/ "operation/DeleteVODChannel") | `zoom_events:delete:vod_channel`, `zoom_events:delete:vod_channel:admin` |
| [Create VOD channel](https://developers.zoom.us/docs/api/events/ "operation/createVodChannel") | `zoom_events:write:vod_channel`, `zoom_events:write:vod_channel:admin` |
| [Delete VOD channel video](https://developers.zoom.us/docs/api/events/ "operation/DeleteVODChannelVideo") | `zoom_events:delete:vod_channel_videos`, `zoom_events:delete:vod_channel_videos:admin` |
| [Update VOD channel](https://developers.zoom.us/docs/api/events/ "operation/UpdateVideoChannel") | `zoom_events:update:vod_channel`, `zoom_events:update:vod_channel:admin` |
| [Get VOD channel details](https://developers.zoom.us/docs/api/events/ "operation/getVODChannelDetail") | `zoom_events:read:vod_channel`, `zoom_events:read:vod_channel:admin` |
| [List channels](https://developers.zoom.us/docs/api/events/ "operation/getVODChannels") | `zoom_events:read:list_all_vod_channels`, `zoom_events:read:list_all_vod_channels:admin` |
| [Add VOD channel videos](https://developers.zoom.us/docs/api/events/ "operation/AddVODChannelVideos") | `zoom_events:write:vod_channel_videos`, `zoom_events:write:vod_channel_videos:admin` |

### Video On-Demand Registrations

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List VOD Registration](https://developers.zoom.us/docs/api/events/ "operation/ListVODRegistration") | `zoom_events:read:vod_registrations`, `zoom_events:read:vod_registrations:admin` |
| [Get VOD Registration Questions](https://developers.zoom.us/docs/api/events/ "operation/getRegistrationQuestionsForVODChannel") | `zoom_events:read:vod_registration_questions`, `zoom_events:read:vod_registration_questions:admin` |
| [update VOD channel registration questions](https://developers.zoom.us/docs/api/events/ "operation/updateRegistrationQuestionsForVODchannel") | `zoom_events:update:vod_registration_questions`, `zoom_events:update:vod_registration_questions:admin` |
| [VOD channel registration](https://developers.zoom.us/docs/api/events/ "operation/VODTicketRegistration") | `zoom_events:write:vod_registration`, `zoom_events:write:vod_registration:admin` |

## Zoom Mail


### Drafts

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update the specified draft email](https://developers.zoom.us/docs/api/mail/ "operation/update_draft_email") | `email:update:draft`, `email:update:draft:admin` |
| [List emails from draft folder](https://developers.zoom.us/docs/api/mail/ "operation/list_draft_emails") | `email:read:list_drafts`, `email:read:list_drafts:admin` |
| [Get the specified draft email](https://developers.zoom.us/docs/api/mail/ "operation/get_draft_email") | `email:read:draft`, `email:read:draft:admin` |
| [Send out a draft email](https://developers.zoom.us/docs/api/mail/ "operation/send_draft_email") | `email:write:send_draft`, `email:write:send_draft:admin` |
| [Delete an existing draft email](https://developers.zoom.us/docs/api/mail/ "operation/delete_draft_email") | `email:delete:draft`, `email:delete:draft:admin` |
| [Create a new draft email](https://developers.zoom.us/docs/api/mail/ "operation/create_draft_email") | `email:write:draft`, `email:write:draft:admin` |

### History

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List history of events for mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_mailbox_history") | `email:read:history`, `email:read:history:admin` |

### Labels

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get the specified label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/get_label_in_mailbox") | `email:read:label`, `email:read:label:admin` |
| [Update the specified label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/update_label_in_mailbox") | `email:update:label`, `email:update:label:admin` |
| [List labels in the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_labels_in_mailbox") | `email:read:list_labels`, `email:read:list_labels:admin` |
| [Create a new label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/create_label_in_mailbox") | `email:write:label`, `email:write:label:admin` |
| [Delete an existing label from mailbox](https://developers.zoom.us/docs/api/mail/ "operation/delete_label_from_mailbox") | `email:delete:label`, `email:delete:label:admin` |
| [Patch the specified label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/patch_label_in_mailbox") | `email:update:label`, `email:update:label:admin` |

### Mailbox

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get the mailbox profile](https://developers.zoom.us/docs/api/mail/ "operation/get_mailbox_profile") | `email:read:profile`, `email:read:profile:admin` |

### Messages

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete an existing email](https://developers.zoom.us/docs/api/mail/ "operation/delete_email") | `email:delete:msg`, `email:delete:msg:admin` |
| [Move the specified email to TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/trash_email") | `email:write:trash_msg`, `email:write:trash_msg:admin` |
| [Move the specified email out of TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/untrash_email") | `email:write:untrash_msg`, `email:write:untrash_msg:admin` |
| [Update the specified email](https://developers.zoom.us/docs/api/mail/ "operation/update_email") | `email:write:modify_msg`, `email:write:modify_msg:admin` |
| [List emails from the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_emails") | `email:read:list_msgs`, `email:read:list_msgs:admin` |
| [Send out an email](https://developers.zoom.us/docs/api/mail/ "operation/send_email") | `email:write:send_msg`, `email:write:send_msg:admin` |
| [Batch delete the specified emails](https://developers.zoom.us/docs/api/mail/ "operation/batch_delete_emails") | `email:write:batch_delete_msgs`, `email:write:batch_delete_msgs:admin` |
| [Batch modify the specified emails](https://developers.zoom.us/docs/api/mail/ "operation/batch_modify_emails") | `email:write:batch_modify_msgs`, `email:write:batch_modify_msgs:admin` |
| [Create a new email](https://developers.zoom.us/docs/api/mail/ "operation/create_email") | `email:write:msg`, `email:write:msg:admin` |
| [Get the specified email](https://developers.zoom.us/docs/api/mail/ "operation/get_email") | `email:read:msg`, `email:read:msg:admin` |

### Messages.Attachments

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get the specified attachment for an email](https://developers.zoom.us/docs/api/mail/ "operation/get_email_attachment") | `email:read:attachment`, `email:read:attachment:admin` |

### Settings

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update mailbox vacation response setting](https://developers.zoom.us/docs/api/mail/ "operation/update_mailbox_vacation_response_setting") | `email:update:setting_vacation`, `email:update:setting_vacation:admin` |
| [Get mailbox vacation response setting](https://developers.zoom.us/docs/api/mail/ "operation/get_mail_vacation_response_setting") | `email:read:setting_vacation`, `email:read:setting_vacation:admin` |

### Settings.Delegates

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Revoke an existing delegate access from the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/revoke_mailbox_delegate") | `email:delete:setting_delegate`, `email:delete:setting_delegate:admin` |
| [List delegates on the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_mailbox_delegates") | `email:read:list_setting_delegates`, `email:read:list_setting_delegates:admin` |
| [Grant a new delegate access on the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/grant_mailbox_delegate") | `email:write:setting_delegate`, `email:write:setting_delegate:admin` |
| [Get the specified delegate on the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/get_mailbox_delegate") | `email:read:setting_delegate`, `email:read:setting_delegate:admin` |

### Settings.Filters

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get the specified email filter](https://developers.zoom.us/docs/api/mail/ "operation/get_email_filter") | `email:read:setting_filter`, `email:read:setting_filter:admin` |
| [Delete the specified email filter](https://developers.zoom.us/docs/api/mail/ "operation/delete_email_filter") | `email:delete:setting_filter`, `email:delete:setting_filter:admin` |
| [Create an email filter](https://developers.zoom.us/docs/api/mail/ "operation/create_email_filter") | `email:write:setting_filter`, `email:write:setting_filter:admin` |
| [List email filters](https://developers.zoom.us/docs/api/mail/ "operation/list_email_filters") | `email:read:list_setting_filters`, `email:read:list_setting_filters:admin` |

### Threads

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete an existing email thread](https://developers.zoom.us/docs/api/mail/ "operation/delete_email_thread") | `email:delete:thread`, `email:delete:thread:admin` |
| [Get the specified email thread](https://developers.zoom.us/docs/api/mail/ "operation/get_email_thread") | `email:read:thread`, `email:read:thread:admin` |
| [Move the specified thread out of TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/untrash_email_thread") | `email:write:untrash_thread`, `email:write:untrash_thread:admin` |
| [Move the specified thread to TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/trash_email_thread") | `email:write:trash_thread`, `email:write:trash_thread:admin` |
| [List email threads from the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_email_threads") | `email:read:list_threads`, `email:read:list_threads:admin` |
| [Update the specified thread](https://developers.zoom.us/docs/api/mail/ "operation/update_email_thread") | `email:write:thread`, `email:write:thread:admin` |

## Zoom Meeting


### Archiving

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a meeting's archived files](https://developers.zoom.us/docs/api/meetings/ "operation/getArchivedFiles") | `archiving:read:archived_files:admin`, `archiving:read:archived_files` |
| [List archived files](https://developers.zoom.us/docs/api/meetings/ "operation/listArchivedFiles") | `archiving:read:list_archived_files:admin`, `archiving:read:list_archived_files:master` |
| [List archived files](https://developers.zoom.us/docs/api/meetings/ma/ "operation/listArchivedFiles") | `archiving:read:list_archived_files:master` |
| [Get archived file statistics](https://developers.zoom.us/docs/api/meetings/ "operation/getArchivedFileStatistics") | `archiving:read:archived_file_statistics:admin` |
| [Get a meeting's archive token for local archiving](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLocalArchivingArchiveToken") | `meeting:read:local_archiving_token:admin` |
| [Update an archived file's auto-delete status](https://developers.zoom.us/docs/api/meetings/ "operation/updateArchivedFile") | `archiving:update:archived_file_auto_delete_status`, `archiving:update:archived_file_auto_delete_status:admin` |
| [Delete a meeting's archived files](https://developers.zoom.us/docs/api/meetings/ "operation/deleteArchivedFiles") | `archiving:delete:archived_files:admin` |

### Cloud Recording

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a meeting or webinar recording's analytics details](https://developers.zoom.us/docs/api/meetings/ "operation/analytics_details") | `cloud_recording:read:recording_analytics_details`, `cloud_recording:read:recording_analytics_details:master`, `cloud_recording:read:recording_analytics_details:admin` |
| [Get a meeting or webinar recording's analytics details](https://developers.zoom.us/docs/api/meetings/ma/ "operation/analytics_details") | `cloud_recording:read:recording_analytics_details:master` |
| [Get a meeting transcript](https://developers.zoom.us/docs/api/meetings/ "operation/GetMeetingTranscript") | `cloud_recording:read:meeting_transcript`, `cloud_recording:read:meeting_transcript:admin` |
| [Recover meeting recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingStatusUpdate") | `cloud_recording:update:recover_meeting_recordings`, `cloud_recording:update:recover_meeting_recordings:master`, `cloud_recording:update:recover_meeting_recordings:admin` |
| [Recover meeting recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingStatusUpdate") | `cloud_recording:update:recover_meeting_recordings:master` |
| [Get meeting recording settings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingSettingUpdate") | `cloud_recording:read:recording_settings`, `cloud_recording:read:recording_settings:admin`, `cloud_recording:read:recording_settings:master` |
| [Get meeting recording settings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingSettingUpdate") | `cloud_recording:read:recording_settings:master` |
| [Get registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/recordingRegistrantsQuestionsGet") | `cloud_recording:read:registration_questions`, `cloud_recording:read:registration_questions:master`, `cloud_recording:read:registration_questions:admin` |
| [Get registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingRegistrantsQuestionsGet") | `cloud_recording:read:registration_questions:master` |
| [Create a recording registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRecordingRegistrantCreate") | `cloud_recording:write:recording_registrant`, `cloud_recording:write:recording_registrant:master`, `cloud_recording:write:recording_registrant:admin` |
| [Create a recording registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRecordingRegistrantCreate") | `cloud_recording:write:recording_registrant:master` |
| [List an account's recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListRecordingsOfAnAccount") | `cloud_recording:read:list_account_recordings:master`, `cloud_recording:read:list_account_recordings:admin` |
| [List all recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingsList") | `cloud_recording:read:list_user_recordings`, `cloud_recording:read:list_user_recordings:master`, `cloud_recording:read:list_user_recordings:admin` |
| [List all recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingsList") | `cloud_recording:read:list_user_recordings:master` |
| [Update a registrant's status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRecordingRegistrantStatus") | `cloud_recording:update:registrant_status`, `cloud_recording:update:registrant_status:master`, `cloud_recording:update:registrant_status:admin` |
| [Update a registrant's status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRecordingRegistrantStatus") | `cloud_recording:update:registrant_status:master` |
| [Get a meeting or webinar recording's analytics summary](https://developers.zoom.us/docs/api/meetings/ "operation/analytics_summary") | `cloud_recording:read:recording_analytics_summary`, `cloud_recording:read:recording_analytics_summary:master`, `cloud_recording:read:recording_analytics_summary:admin` |
| [Get a meeting or webinar recording's analytics summary](https://developers.zoom.us/docs/api/meetings/ma/ "operation/analytics_summary") | `cloud_recording:read:recording_analytics_summary:master` |
| [Recover a single recording](https://developers.zoom.us/docs/api/meetings/ "operation/recordingStatusUpdateOne") | `cloud_recording:update:recover_single_recording`, `cloud_recording:update:recover_single_recording:master`, `cloud_recording:update:recover_single_recording:admin` |
| [Recover a single recording](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingStatusUpdateOne") | `cloud_recording:update:recover_single_recording:master` |
| [List recording registrants](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRecordingRegistrants") | `cloud_recording:read:list_recording_registrants`, `cloud_recording:read:list_recording_registrants:admin`, `cloud_recording:read:list_recording_registrants:master` |
| [List recording registrants](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRecordingRegistrants") | `cloud_recording:read:list_recording_registrants:master` |
| [Delete a recording file for a meeting or webinar](https://developers.zoom.us/docs/api/meetings/ "operation/recordingDeleteOne") | `cloud_recording:delete:recording_file`, `cloud_recording:delete:recording_file:admin`, `cloud_recording:delete:recording_file:master` |
| [Delete a recording file for a meeting or webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingDeleteOne") | `cloud_recording:delete:recording_file:master` |
| [Delete meeting or webinar recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingDelete") | `cloud_recording:delete:meeting_recording`, `cloud_recording:delete:meeting_recording:admin`, `cloud_recording:delete:meeting_recording:master` |
| [Delete meeting or webinar recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingDelete") | `cloud_recording:delete:meeting_recording:master` |
| [Update meeting recording settings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingSettingsUpdate") | `cloud_recording:update:recording_settings`, `cloud_recording:update:recording_settings:master`, `cloud_recording:update:recording_settings:admin` |
| [Update meeting recording settings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingSettingsUpdate") | `cloud_recording:update:recording_settings:master` |
| [Get meeting recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingGet") | `cloud_recording:read:list_recording_files:admin`, `cloud_recording:read:list_recording_files`, `cloud_recording:read:list_recording_files:master` |
| [Get meeting recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingGet") | `cloud_recording:read:list_recording_files:master` |
| [Update registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/recordingRegistrantQuestionUpdate") | `cloud_recording:update:registration_questions:admin`, `cloud_recording:update:registration_questions`, `cloud_recording:update:registration_questions:master` |
| [Update registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingRegistrantQuestionUpdate") | `cloud_recording:update:registration_questions:master` |
| [Delete a meeting or webinar transcript](https://developers.zoom.us/docs/api/meetings/ "operation/DeleteMeetingTranscript") | `cloud_recording:delete:meeting_transcript`, `cloud_recording:delete:meeting_transcript:admin` |

### Devices

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Upgrade ZPA firmware or app](https://developers.zoom.us/docs/api/meetings/ "operation/UpgradeZpas/app") | `device:write:zpa_os_app:admin`, `device:write:zpa_os_app:master` |
| [Get ZPA version info](https://developers.zoom.us/docs/api/meetings/ "operation/GetZpaVersioninfo") | `device:read:list_zpa_versions:admin`, `device:read:list_zpa_versions:master` |
| [Assign a device to a user or commonarea](https://developers.zoom.us/docs/api/meetings/ "operation/Assigndevicetoauser/commonarea") | `device:write:zpa_device:admin`, `device:write:zpa_device:master` |
| [Delete ZPA device by vendor and mac address](https://developers.zoom.us/docs/api/meetings/ "operation/DeleteZpaDeviceByVendorAndMacAddress") | `device:delete:zpa_device:admin`, `device:delete:zpa_device:master` |
| [Get ZDM group info](https://developers.zoom.us/docs/api/meetings/ "operation/Getzdmgroupinfo") | `device:read:list_groups:admin`, `device:read:list_groups:master` |
| [Assign a device to a group](https://developers.zoom.us/docs/api/meetings/ "operation/assginGroup") | `device:write:group:admin`, `device:write:group:master` |
| [Get Zoom Phone Appliance settings by user ID](https://developers.zoom.us/docs/api/meetings/ "operation/GetZpaDeviceListProfileSettingOfaUser") | `device:read:user_setting:admin`, `device:read:user_setting:master` |
| [Change device association](https://developers.zoom.us/docs/api/meetings/ "operation/changeDeviceAssociation") | `device:update:zdm_device_assignment:admin` |

### H323 Devices

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create a H.323/SIP device](https://developers.zoom.us/docs/api/meetings/ "operation/deviceCreate") | `h323_device:write:device:admin` |
| [Delete a H.323/SIP device](https://developers.zoom.us/docs/api/meetings/ "operation/deviceDelete") | `h323_device:delete:device:admin` |
| [Update a H.323/SIP device](https://developers.zoom.us/docs/api/meetings/ "operation/deviceUpdate") | `h323_device:update:device:admin` |
| [List all H.323/SIP devices](https://developers.zoom.us/docs/api/meetings/ "operation/deviceList") | `h323_device:read:list_devices:admin` |

### In-Meeting Apps

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add a meeting app](https://developers.zoom.us/docs/api/meetings/ "operation/meetingAppAdd") | `meeting:write:open_app`, `meeting:write:open_app:admin` |
| [Delete a meeting app](https://developers.zoom.us/docs/api/meetings/ "operation/meetingAppDelete") | `meeting:delete:open_app`, `meeting:delete:open_app:admin` |

### In-Meeting Features

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a meeting's join token for local recording](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLocalRecordingJoinToken") | `meeting:read:local_recording_token`, `meeting:read:local_recording_token:admin` |
| [Use in-meeting controls](https://developers.zoom.us/docs/api/meetings/ "operation/inMeetingControl") | `meeting:update:in_meeting_controls`, `meeting:update:in_meeting_controls:admin` |
| [Use in-meeting controls](https://developers.zoom.us/docs/api/meetings/ma/ "operation/inMeetingControl") | `meeting:update:in_meeting_controls:master` |
| [Update a live meeting message](https://developers.zoom.us/docs/api/meetings/ "operation/updateMeetingChatMessageById") | `meeting:update:live_meeting_chat_message`, `meeting:update:live_meeting_chat_message:admin` |
| [Get meeting's token](https://developers.zoom.us/docs/api/meetings/ "operation/meetingToken") | `meeting:read:token`, `meeting:read:token:admin` |
| [Get meeting's token](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingToken") | `meeting:read:token:master` |
| [Delete a live meeting message](https://developers.zoom.us/docs/api/meetings/ "operation/deleteMeetingChatMessageById") | `meeting:delete:live_meeting_chat_message`, `meeting:delete:live_meeting_chat_message:admin` |

### Invitation & Registration

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete a meeting registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingregistrantdelete") | `meeting:delete:registrant`, `meeting:delete:registrant:admin` |
| [Delete a meeting registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingregistrantdelete") | `meeting:delete:registrant:master` |
| [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ "operation/addBatchRegistrants") | `meeting:write:batch_registrants`, `meeting:write:batch_registrants:admin` |
| [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ma/ "operation/addBatchRegistrants") | `meeting:write:batch_registrants:master` |
| [Get meeting invitation](https://developers.zoom.us/docs/api/meetings/ "operation/meetingInvitation") | `meeting:read:invitation`, `meeting:read:invitation:admin` |
| [Get meeting invitation](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingInvitation") | `meeting:read:invitation:master` |
| [Add a meeting registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantCreate") | `meeting:write:registrant`, `meeting:write:registrant:admin` |
| [Add a meeting registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrantCreate") | `meeting:write:registrant:master` |
| [Update registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantQuestionUpdate") | `meeting:update:registration_question`, `meeting:update:registration_question:admin` |
| [Update registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrantQuestionUpdate") | `meeting:update:registration_question:master` |
| [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantStatus") | `meeting:update:registrant_status`, `meeting:update:registrant_status:admin` |
| [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrantStatus") | `meeting:update:registrant_status:master` |
| [Create a meeting's invite links](https://developers.zoom.us/docs/api/meetings/ "operation/meetingInviteLinksCreate") | `meeting:write:invite_links`, `meeting:write:invite_links:admin` |
| [Create a meeting's invite links](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingInviteLinksCreate") | `meeting:write:invite_links:master` |
| [List meeting registrants](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrants") | `meeting:read:list_registrants`, `meeting:read:list_registrants:admin` |
| [List meeting registrants](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrants") | `meeting:read:list_registrants:master` |
| [List registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantsQuestionsGet") | `meeting:read:list_registration_questions`, `meeting:read:list_registration_questions:admin` |
| [Get a meeting registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantGet") | `meeting:read:registrant`, `meeting:read:registrant:admin` |
| [Get a meeting registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrantGet") | `meeting:read:registrant:master` |

### Live streaming

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update a livestream](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLiveStreamUpdate") | `meeting:update:livestream`, `meeting:update:livestream:admin` |
| [Update a livestream](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingLiveStreamUpdate") | `meeting:update:livestream:master` |
| [Update livestream status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLiveStreamStatusUpdate") | `meeting:update:livestream_status`, `meeting:update:livestream_status:admin` |
| [Update livestream status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingLiveStreamStatusUpdate") | `meeting:update:livestream_status:master` |
| [Get livestream details](https://developers.zoom.us/docs/api/meetings/ "operation/getMeetingLiveStreamDetails") | `meeting:read:livestream`, `meeting:read:livestream:admin` |
| [Get livestream details](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getMeetingLiveStreamDetails") | `meeting:read:livestream:master` |
| [Get a meeting's join token for live streaming](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLiveStreamingJoinToken") | `meeting:read:live_streaming_token`, `meeting:read:live_streaming_token:admin` |

### Meetings

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List past meeting instances](https://developers.zoom.us/docs/api/meetings/ "operation/pastMeetings") | `meeting:read:list_past_instances`, `meeting:read:list_past_instances:admin` |
| [List past meeting instances](https://developers.zoom.us/docs/api/meetings/ma/ "operation/pastMeetings") | `meeting:read:list_past_instances:master` |
| [Get past meeting participants](https://developers.zoom.us/docs/api/meetings/ "operation/pastMeetingParticipants") | `meeting:read:list_past_participants`, `meeting:read:list_past_participants:admin` |
| [Get a meeting SIP URI with passcode](https://developers.zoom.us/docs/api/meetings/ "operation/getSipDialingWithPasscode") | `meeting:write:sip_dialing`, `meeting:write:sip_dialing:admin` |
| [Create a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingCreate") | `meeting:write:meeting`, `meeting:write:meeting:admin` |
| [Create a meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingCreate") | `meeting:write:meeting:master` |
| [Update meeting status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingStatus") | `meeting:update:status`, `meeting:update:status:admin` |
| [Update meeting status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingStatus") | `meeting:update:status:master` |
| [Get past meeting details](https://developers.zoom.us/docs/api/meetings/ "operation/pastMeetingDetails") | `meeting:read:past_meeting`, `meeting:read:past_meeting:admin` |
| [List meetings](https://developers.zoom.us/docs/api/meetings/ "operation/meetings") | `meeting:read:list_meetings`, `meeting:read:list_meetings:admin` |
| [List meetings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetings") | `meeting:read:list_meetings:master` |
| [Update a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingUpdate") | `meeting:update:meeting:admin`, `meeting:update:meeting` |
| [Update a meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingUpdate") | `meeting:update:meeting:master` |
| [Delete a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingDelete") | `meeting:delete:meeting`, `meeting:delete:meeting:admin` |
| [Delete a meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingDelete") | `meeting:delete:meeting:master` |
| [Update participant Real-Time Media Streams (RTMS) app status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRTMSStatusUpdate") | `meeting:update:participant_rtms_app_status`, `meeting:update:participant_rtms_app_status:admin` |
| [Get a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meeting") | `meeting:read:meeting`, `meeting:read:meeting:admin` |
| [Get a meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meeting") | `meeting:read:meeting:master` |
| [List upcoming meetings](https://developers.zoom.us/docs/api/meetings/ "operation/listUpcomingMeeting") | `meeting:read:list_upcoming_meetings`, `meeting:read:list_upcoming_meetings:admin` |
| [List past meetings' Q&A](https://developers.zoom.us/docs/api/meetings/ "operation/listPastMeetingQA") | `meeting:read:past_qa`, `meeting:read:past_qa:admin` |

### PAC

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List a user's PAC accounts](https://developers.zoom.us/docs/api/meetings/ "operation/userPACs") | `pac:read:list_pac_accounts`, `pac:read:list_pac_accounts:admin` |
| [List a user's PAC accounts](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userPACs") | `pac:read:list_pac_accounts:master` |

### Polls

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollDelete") | `meeting:delete:poll`, `meeting:delete:poll:admin` |
| [Delete a meeting poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPollDelete") | `meeting:delete:poll:master` |
| [List meeting polls](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPolls") | `meeting:read:list_polls`, `meeting:read:list_polls:admin` |
| [List meeting polls](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPolls") | `meeting:read:list_polls:master` |
| [List past meeting's poll results](https://developers.zoom.us/docs/api/meetings/ "operation/listPastMeetingPolls") | `meeting:read:list_poll_results`, `meeting:read:list_poll_results:admin` |
| [Perform batch poll creation](https://developers.zoom.us/docs/api/meetings/ "operation/createBatchPolls") | `meeting:write:batch_polls`, `meeting:write:batch_polls:admin` |
| [Perform batch poll creation](https://developers.zoom.us/docs/api/meetings/ma/ "operation/createBatchPolls") | `meeting:write:batch_polls:master` |
| [Create a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollCreate") | `meeting:write:poll`, `meeting:write:poll:admin` |
| [Create a meeting poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPollCreate") | `meeting:write:poll:master` |
| [Get a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollGet") | `meeting:read:poll`, `meeting:read:poll:admin` |
| [Get a meeting poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPollGet") | `meeting:read:poll:master` |
| [Update a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollUpdate") | `meeting:update:poll`, `meeting:update:poll:admin` |
| [Update a meeting poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPollUpdate") | `meeting:update:poll:master` |

### Reports

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a meeting activities report](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingactivitylogs") | `report:read:meeting_activity_log:admin` |
| [Get a meeting activities report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingactivitylogs") | `report:read:meeting_activity_log:master` |
| [Get telephone reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportTelephone") | `report:read:telephone:admin` |
| [Get telephone reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportTelephone") | `report:read:telephone:master` |
| [Get meeting detail reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingDetails") | `report:read:meeting:admin` |
| [Get meeting detail reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingDetails") | `report:read:meeting:master` |
| [Get operation logs report](https://developers.zoom.us/docs/api/meetings/ "operation/reportOperationLogs") | `report:read:operation_logs:admin` |
| [Get operation logs report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportOperationLogs") | `report:read:operation_logs:master` |
| [Get meeting Q&A report](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingQA") | `report:read:meeting_qna:admin` |
| [Get meeting Q&A report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingQA") | `report:read:meeting_qna:master` |
| [Get history meeting and webinar list](https://developers.zoom.us/docs/api/meetings/ "operation/Gethistorymeetingandwebinarlist") | `report:read:list_history_meetings:admin` |
| [Get history meeting and webinar list](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Gethistorymeetingandwebinarlist") | `report:read:list_history_meetings:master` |
| [Get remote support report](https://developers.zoom.us/docs/api/meetings/ "operation/Getremotesupportreport") | `report:read:remote_support:admin` |
| [Get remote support report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Getremotesupportreport") | `report:read:remote_support:master` |
| [Get webinar poll reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarPolls") | `report:read:list_webinar_polls:admin` |
| [Get webinar poll reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportWebinarPolls") | `report:read:list_webinar_polls:master` |
| [Get webinar Q&A report](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarQA") | `report:read:webinar_qna:admin` |
| [Get webinar Q&A report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportWebinarQA") | `report:read:webinar_qna:master` |
| [Get sign In / sign out activity report](https://developers.zoom.us/docs/api/meetings/ "operation/reportSignInSignOutActivities") | `report:read:user_activities:admin` |
| [Get sign In / sign out activity report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportSignInSignOutActivities") | `report:read:user_activities:master` |
| [Get meeting poll reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingPolls") | `report:read:list_meeting_polls:admin` |
| [Get meeting poll reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingPolls") | `report:read:list_meeting_polls:master` |
| [Get meeting reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetings") | `report:read:user:admin` |
| [Get meeting reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetings") | `report:read:user:master` |
| [Get active or inactive host reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportUsers") | `report:read:list_users:admin` |
| [Get active or inactive host reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportUsers") | `report:read:list_users:master` |
| [Get webinar participant reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarParticipants") | `report:read:list_webinar_participants:admin` |
| [Get webinar participant reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportWebinarParticipants") | `report:read:list_webinar_participants:master` |
| [Get upcoming events reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportUpcomingEvents") | `report:read:upcoming_meetings_webinars:admin` |
| [Get upcoming events reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportUpcomingEvents") | `report:read:upcoming_meetings_webinars:master` |
| [Get webinar survey report](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarSurvey") | `report:read:webinar_survey:admin` |
| [Get webinar survey report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportWebinarSurvey") | `report:read:webinar_survey:master` |
| [Get meeting participant reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingParticipants") | `report:read:list_meeting_participants:admin` |
| [Get meeting participant reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingParticipants") | `report:read:list_meeting_participants:master` |
| [Get billing reports](https://developers.zoom.us/docs/api/meetings/ "operation/getBillingReport") | `report:read:billing:admin` |
| [Get billing reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getBillingReport") | `report:read:billing:master` |
| [Get webinar detail reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarDetails") | `report:read:webinar:admin` |
| [Get webinar detail reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportWebinarDetails") | `report:read:webinar:master` |
| [Get billing invoice reports](https://developers.zoom.us/docs/api/meetings/ "operation/getBillingInvoicesReports") | `report:read:billing_invoice:admin` |
| [Get billing invoice reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getBillingInvoicesReports") | `report:read:billing_invoice:master` |
| [Get meeting survey report](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingSurvey") | `report:read:meeting_survey:admin` |
| [Get meeting survey report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingSurvey") | `report:read:meeting_survey:master` |

### SIP Connected Audio

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List internal call-out countries](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListInternalCall-outCountries") | `sip_connected_audio:read:callout_countries:master`, `sip_connected_audio:read:callout_countries:admin` |
| [List internal numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListInternalNumbers") | `sip_connected_audio:read:internal_numbers:master`, `sip_connected_audio:read:internal_numbers:admin` |
| [Add internal call-out countries](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AddInternalCall-outCountries") | `sip_connected_audio:write:callout_countries:admin`, `sip_connected_audio:write:callout_countries:master` |
| [Assign SIP trunk configuration](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AssignSIPTrunkConfiguration") | `sip_connected_audio:update:settings:master`, `sip_connected_audio:update:settings:admin` |
| [Add internal numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AddInternalNumbers") | `sip_connected_audio:write:internal_numbers:admin`, `sip_connected_audio:write:internal_numbers:master` |
| [Get SIP trunk configuration](https://developers.zoom.us/docs/api/meetings/ma/ "operation/GetSIPTrunkConfiguration") | `sip_connected_audio:read:settings:master`, `sip_connected_audio:read:settings:admin` |
| [List SIP trunks](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListSIPTrunks") | `sip_connected_audio:read:trunks:master`, `sip_connected_audio:read:trunks:admin` |
| [Assign SIP trunks](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AssignSIPTrunks") | `sip_connected_audio:write:trunks:master` |
| [Delete a SIP trunk](https://developers.zoom.us/docs/api/meetings/ma/ "operation/DeleteASIPTrunk") | `sip_connected_audio:delete:trunks:master` |
| [Delete all numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/DeleteAllNumbers") | `sip_connected_audio:delete:numbers:master` |
| [Assign numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AssignNumbers") | `sip_connected_audio:write:numbers:master` |
| [Delete an internal number](https://developers.zoom.us/docs/api/meetings/ma/ "operation/DeleteAnInternalNumber") | `sip_connected_audio:delete:internal_numbers:admin`, `sip_connected_audio:delete:internal_numbers:master` |
| [List SIP trunk numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/listSipTrunkNumbers") | `sip_connected_audio:read:numbers:master` |
| [Update an internal number](https://developers.zoom.us/docs/api/meetings/ma/ "operation/UpdateAnInternalNumber") | `sip_connected_audio:update:internal_numbers:master`, `sip_connected_audio:update:internal_numbers:admin` |
| [Delete internal call-out country](https://developers.zoom.us/docs/api/meetings/ma/ "operation/DeleteInternalCall-outCountry") | `sip_connected_audio:delete:callout_countries:master`, `sip_connected_audio:delete:callout_countries:admin` |

### SIP Phone

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Enable SIP phone](https://developers.zoom.us/docs/api/meetings/ "operation/EnableSIPPhonePhones") | `sip_phone:write:sip_phone:admin` |
| [Enable SIP phone](https://developers.zoom.us/docs/api/meetings/ma/ "operation/EnableSIPPhonePhones") | `sip_phone:write:sip_phone:master` |
| [Update SIP phone](https://developers.zoom.us/docs/api/meetings/ "operation/UpdateSIPPhonePhones") | `sip_phone:update:sip_phone:admin` |
| [Update SIP phone](https://developers.zoom.us/docs/api/meetings/ma/ "operation/UpdateSIPPhonePhones") | `sip_phone:update:sip_phone:master` |
| [List SIP phones](https://developers.zoom.us/docs/api/meetings/ "operation/ListSIPPhonePhones") | `sip_phone:read:list_sip_phones:admin` |
| [List SIP phones](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListSIPPhonePhones") | `sip_phone:read:list_sip_phones:master` |
| [Delete SIP phone](https://developers.zoom.us/docs/api/meetings/ "operation/deleteSIPPhonePhones") | `sip_phone:delete:sip_phone:admin` |
| [Delete SIP phone](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteSIPPhonePhones") | `sip_phone:delete:sip_phone:master` |

### Summaries

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List an account's meeting or webinar summaries](https://developers.zoom.us/docs/api/meetings/ "operation/Listmeetingsummaries") | `meeting:read:list_summaries:admin` |
| [List an account's meeting or webinar summaries](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Listmeetingsummaries") | `meeting:read:list_summaries:master` |
| [Delete a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ "operation/Deletemeetingorwebinarsummary") | `meeting:delete:summary`, `meeting:delete:summary:admin` |
| [Delete a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Deletemeetingorwebinarsummary") | `meeting:delete:summary:master` |
| [Get a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ "operation/Getameetingsummary") | `meeting:read:summary`, `meeting:read:summary:admin` |
| [Get a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Getameetingsummary") | `meeting:read:summary:master` |

### Surveys

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update a meeting survey](https://developers.zoom.us/docs/api/meetings/ "operation/meetingSurveyUpdate") | `meeting:update:survey`, `meeting:update:survey:admin` |
| [Update a meeting survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingSurveyUpdate") | `meeting:update:survey:master` |
| [Get a meeting survey](https://developers.zoom.us/docs/api/meetings/ "operation/meetingSurveyGet") | `meeting:read:survey`, `meeting:read:survey:admin` |
| [Get a meeting survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingSurveyGet") | `meeting:read:survey:master` |
| [Delete a meeting survey](https://developers.zoom.us/docs/api/meetings/ "operation/meetingSurveyDelete") | `meeting:delete:survey`, `meeting:delete:survey:admin` |
| [Delete a meeting survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingSurveyDelete") | `meeting:delete:survey:master` |

### TSP

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add a user's TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPCreate") | `tsp:write:tsp_account`, `tsp:write:tsp_account:admin` |
| [Add a user's TSP account](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSPCreate") | `tsp:write:tsp_account:master` |
| [Get account's TSP information](https://developers.zoom.us/docs/api/meetings/ "operation/tsp") | `tsp:read:tsp:admin` |
| [Get account's TSP information](https://developers.zoom.us/docs/api/meetings/ma/ "operation/tsp") | `tsp:read:tsp:master` |
| [Update a TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPUpdate") | `tsp:update:tsp_account`, `tsp:update:tsp_account:admin` |
| [Update a TSP account](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSPUpdate") | `tsp:update:tsp_account:master` |
| [Delete a user's TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPDelete") | `tsp:delete:tsp_account`, `tsp:delete:tsp_account:admin` |
| [Delete a user's TSP account](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSPDelete") | `tsp:delete:tsp_account:master` |
| [Set global dial-in URL for a TSP user](https://developers.zoom.us/docs/api/meetings/ "operation/tspUrlUpdate") | `tsp:update:tsp_settings`, `tsp:update:tsp_settings:admin` |
| [Set global dial-in URL for a TSP user](https://developers.zoom.us/docs/api/meetings/ma/ "operation/tspUrlUpdate") | `tsp:update:tsp_settings:master` |
| [Get a user's TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSP") | `tsp:read:tsp_account`, `tsp:read:tsp_account:admin` |
| [Get a user's TSP account](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSP") | `tsp:read:tsp_account:master` |
| [Update an account's TSP information](https://developers.zoom.us/docs/api/meetings/ "operation/tspUpdate") | `tsp:update:tsp:admin` |
| [Update an account's TSP information](https://developers.zoom.us/docs/api/meetings/ma/ "operation/tspUpdate") | `tsp:update:tsp:master` |
| [List user's TSP accounts](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPs") | `tsp:read:list_tsp_accounts`, `tsp:read:list_tsp_accounts:admin` |
| [List user's TSP accounts](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSPs") | `tsp:read:list_tsp_accounts:master` |

### Templates

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List meeting templates](https://developers.zoom.us/docs/api/meetings/ "operation/listMeetingTemplates") | `meeting:read:list_templates`, `meeting:read:list_templates:admin` |
| [List meeting templates](https://developers.zoom.us/docs/api/meetings/ma/ "operation/listMeetingTemplates") | `meeting:read:list_templates:master` |
| [Create a meeting template from an existing meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingTemplateCreate") | `meeting:write:template`, `meeting:write:template:admin` |
| [Create a meeting template from an existing meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingTemplateCreate") | `meeting:write:template:master` |

### Tracking Field

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a tracking field](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldGet") | `tracking_field:read:tracking_field:admin` |
| [Get a tracking field](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldGet") | `tracking_field:read:tracking_field:master` |
| [Delete a tracking field](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldDelete") | `tracking_field:delete:tracking_field:admin` |
| [Delete a tracking field](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldDelete") | `tracking_field:delete:tracking_field:master` |
| [List tracking fields](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldList") | `tracking_field:read:list_tracking_fields:admin` |
| [List tracking fields](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldList") | `tracking_field:read:list_tracking_fields:master` |
| [Create a tracking field](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldCreate") | `tracking_field:write:tracking_field:admin` |
| [Create a tracking field](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldCreate") | `tracking_field:write:tracking_field:master` |
| [Update a tracking field](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldUpdate") | `tracking_field:update:tracking_field:admin` |
| [Update a tracking field](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldUpdate") | `tracking_field:update:tracking_field:master` |

### Webinars

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinarDelete") | `webinar:delete:webinar`, `webinar:delete:webinar:admin` |
| [Delete a webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarDelete") | `webinar:delete:webinar:master` |
| [List registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantsQuestionsGet") | `webinar:read:list_registration_questions`, `webinar:read:list_registration_questions:admin` |
| [List registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantsQuestionsGet") | `webinar:read:list_registration_questions:master` |
| [Get a webinar's join token for local recording](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLocalRecordingJoinToken") | `webinar:read:local_recording_token`, `webinar:read:local_recording_token:admin` |
| [Create a webinar's poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollCreate") | `webinar:write:poll`, `webinar:write:poll:admin` |
| [Create a webinar's poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPollCreate") | `webinar:write:poll:master` |
| [Upload a webinar's branding virtual background](https://developers.zoom.us/docs/api/meetings/ "operation/uploadWebinarBrandingVB") | `webinar:write:branding_virtual_background`, `webinar:write:branding_virtual_background:admin` |
| [Upload a webinar's branding virtual background](https://developers.zoom.us/docs/api/meetings/ma/ "operation/uploadWebinarBrandingVB") | `webinar:write:branding_virtual_background:master` |
| [List a webinar's polls](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPolls") | `webinar:read:list_polls`, `webinar:read:list_polls:admin` |
| [List a webinar's polls](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPolls") | `webinar:read:list_polls:master` |
| [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantStatus") | `webinar:update:registrant_status`, `webinar:update:registrant_status:admin` |
| [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantStatus") | `webinar:update:registrant_status:master` |
| [Update a live stream](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLiveStreamUpdate") | `webinar:update:livestream`, `webinar:update:livestream:admin` |
| [Update a live stream](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarLiveStreamUpdate") | `webinar:update:livestream:master` |
| [Remove all panelists](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelistsDelete") | `webinar:delete:panelist`, `webinar:delete:panelist:admin` |
| [Remove all panelists](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPanelistsDelete") | `webinar:delete:panelist:master` |
| [Update registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantQuestionUpdate") | `webinar:update:registration_question`, `webinar:update:registration_question:admin` |
| [Update registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantQuestionUpdate") | `webinar:update:registration_question:master` |
| [Delete a webinar survey](https://developers.zoom.us/docs/api/meetings/ "operation/webinarSurveyDelete") | `webinar:delete:survey`, `webinar:delete:survey:admin` |
| [Delete a webinar survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarSurveyDelete") | `webinar:delete:survey:master` |
| [Create a webinar template](https://developers.zoom.us/docs/api/meetings/ "operation/webinarTemplateCreate") | `webinar:write:template`, `webinar:write:template:admin` |
| [Create a webinar template](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarTemplateCreate") | `webinar:write:template:master` |
| [List webinar templates](https://developers.zoom.us/docs/api/meetings/ "operation/listWebinarTemplates") | `webinar:read:list_templates`, `webinar:read:list_templates:admin` |
| [List webinar templates](https://developers.zoom.us/docs/api/meetings/ma/ "operation/listWebinarTemplates") | `webinar:read:list_templates:master` |
| [Get a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinar") | `webinar:read:webinar`, `webinar:read:webinar:admin` |
| [Get a webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinar") | `webinar:read:webinar:master` |
| [Get live stream details](https://developers.zoom.us/docs/api/meetings/ "operation/getWebinarLiveStreamDetails") | `webinar:read:livestream`, `webinar:read:livestream:admin` |
| [Get live stream details](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getWebinarLiveStreamDetails") | `webinar:read:livestream:master` |
| [Upload a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ "operation/uploadWebinarBrandingWallpaper") | `webinar:write:branding_wallpaper`, `webinar:write:branding_wallpaper:admin` |
| [Upload a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ma/ "operation/uploadWebinarBrandingWallpaper") | `webinar:write:branding_wallpaper:master` |
| [Get a webinar poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollGet") | `webinar:read:poll`, `webinar:read:poll:admin` |
| [Get a webinar poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPollGet") | `webinar:read:poll:master` |
| [Get a webinar survey](https://developers.zoom.us/docs/api/meetings/ "operation/webinarSurveyGet") | `webinar:read:survey`, `webinar:read:survey:admin` |
| [Get a webinar survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarSurveyGet") | `webinar:read:survey:master` |
| [Update a webinar poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollUpdate") | `webinar:update:poll`, `webinar:update:poll:admin` |
| [Update a webinar poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPollUpdate") | `webinar:update:poll:master` |
| [List past webinar poll results](https://developers.zoom.us/docs/api/meetings/ "operation/listPastWebinarPollResults") | `webinar:read:list_past_polls`, `webinar:read:list_past_polls:admin` |
| [Get a webinar's archive token for local archiving](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLocalArchivingArchiveToken") | `webinar:read:local_archiving_token:admin` |
| [Create a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinarCreate") | `webinar:write:webinar`, `webinar:write:webinar:admin` |
| [Create a webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarCreate") | `webinar:write:webinar:master` |
| [List webinars](https://developers.zoom.us/docs/api/meetings/ "operation/webinars") | `webinar:read:list_webinars`, `webinar:read:list_webinars:admin` |
| [List webinars](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinars") | `webinar:read:list_webinars:master` |
| [Set webinar's default branding virtual background](https://developers.zoom.us/docs/api/meetings/ "operation/setWebinarBrandingVB") | `webinar:update:branding_virtual_background`, `webinar:update:branding_virtual_background:admin` |
| [Set webinar's default branding virtual background](https://developers.zoom.us/docs/api/meetings/ma/ "operation/setWebinarBrandingVB") | `webinar:update:branding_virtual_background:master` |
| [Get webinar's session branding](https://developers.zoom.us/docs/api/meetings/ "operation/getWebinarBranding") | `webinar:read:branding`, `webinar:read:branding:admin` |
| [Get webinar's session branding](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getWebinarBranding") | `webinar:read:branding:master` |
| [Get a webinar's join token for live streaming](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLiveStreamingJoinToken") | `webinar:read:live_streaming_token`, `webinar:read:live_streaming_token:admin` |
| [Delete a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarBrandingWallpaper") | `webinar:delete:branding_wallpaper`, `webinar:delete:branding_wallpaper:admin` |
| [Delete a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteWebinarBrandingWallpaper") | `webinar:delete:branding_wallpaper:master` |
| [Get a webinar SIP URI with passcode](https://developers.zoom.us/docs/api/meetings/ "operation/getWebinarSipDialingWithPasscode") | `webinar:write:sip_dialing`, `webinar:write:sip_dialing:admin` |
| [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ "operation/addBatchWebinarRegistrants") | `webinar:write:batch_registrants`, `webinar:write:batch_registrants:admin` |
| [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ma/ "operation/addBatchWebinarRegistrants") | `webinar:write:batch_registrants:master` |
| [Update a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinarUpdate") | `webinar:update:webinar`, `webinar:update:webinar:admin` |
| [Update a webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarUpdate") | `webinar:update:webinar:master` |
| [Update webinar status](https://developers.zoom.us/docs/api/meetings/ "operation/webinarStatus") | `webinar:update:status`, `webinar:update:status:admin` |
| [Update webinar status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarStatus") | `webinar:update:status:master` |
| [Delete a webinar's branding virtual backgrounds](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarBrandingVB") | `webinar:delete:branding_virtual_background`, `webinar:delete:branding_virtual_background:admin` |
| [Delete a webinar's branding virtual backgrounds](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteWebinarBrandingVB") | `webinar:delete:branding_virtual_background:master` |
| [List panelists](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelists") | `webinar:read:list_panelists`, `webinar:read:list_panelists:admin` |
| [List panelists](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPanelists") | `webinar:read:list_panelists:master` |
| [Get webinar absentees](https://developers.zoom.us/docs/api/meetings/ "operation/webinarAbsentees") | `webinar:read:list_absentees`, `webinar:read:list_absentees:admin` |
| [Get webinar absentees](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarAbsentees") | `webinar:read:list_absentees:master` |
| [Add a webinar registrant](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantCreate") | `webinar:write:registrant`, `webinar:write:registrant:admin` |
| [Add a webinar registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantCreate") | `webinar:write:registrant:master` |
| [Get webinar tracking sources](https://developers.zoom.us/docs/api/meetings/ "operation/getTrackingSources") | `webinar:read:list_tracking_sources`, `webinar:read:list_tracking_sources:admin` |
| [Get webinar tracking sources](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getTrackingSources") | `webinar:read:list_tracking_sources:master` |
| [Delete a webinar poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollDelete") | `webinar:delete:poll`, `webinar:delete:poll:admin` |
| [Delete a webinar poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPollDelete") | `webinar:delete:poll:master` |
| [Get webinar's token](https://developers.zoom.us/docs/api/meetings/ "operation/webinarToken") | `webinar:read:token`, `webinar:read:token:admin` |
| [Get webinar's token](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarToken") | `webinar:read:token:master` |
| [Get a webinar registrant](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantGet") | `webinar:read:registrant`, `webinar:read:registrant:admin` |
| [Get a webinar registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantGet") | `webinar:read:registrant:master` |
| [Remove a panelist](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelistDelete") | `webinar:delete:panelist`, `webinar:delete:panelist:admin` |
| [Remove a panelist](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPanelistDelete") | `webinar:delete:panelist:master` |
| [Delete a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarBrandingNameTag") | `webinar:delete:branding_name_tag`, `webinar:delete:branding_name_tag:admin` |
| [Delete a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteWebinarBrandingNameTag") | `webinar:delete:branding_name_tag:master` |
| [Update a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ "operation/updateWebinarBrandingNameTag") | `webinar:update:branding_name_tag`, `webinar:update:branding_name_tag:admin` |
| [Update a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ma/ "operation/updateWebinarBrandingNameTag") | `webinar:update:branding_name_tag:master` |
| [List Q&As of a past webinar](https://developers.zoom.us/docs/api/meetings/ "operation/listPastWebinarQA") | `webinar:read:past_qa`, `webinar:read:past_qa:admin` |
| [Add panelists](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelistCreate") | `webinar:write:panelist`, `webinar:write:panelist:admin` |
| [Add panelists](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPanelistCreate") | `webinar:write:panelist:master` |
| [List past webinar instances](https://developers.zoom.us/docs/api/meetings/ "operation/pastWebinars") | `webinar:read:list_past_instances`, `webinar:read:list_past_instances:admin` |
| [List past webinar instances](https://developers.zoom.us/docs/api/meetings/ma/ "operation/pastWebinars") | `webinar:read:list_past_instances:master` |
| [Create webinar's invite links](https://developers.zoom.us/docs/api/meetings/ "operation/webinarInviteLinksCreate") | `webinar:write:invite_links`, `webinar:write:invite_links:admin` |
| [Create webinar's invite links](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarInviteLinksCreate") | `webinar:write:invite_links:master` |
| [Update live stream status](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLiveStreamStatusUpdate") | `webinar:update:livestream_status`, `webinar:update:livestream_status:admin` |
| [Update live stream status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarLiveStreamStatusUpdate") | `webinar:update:livestream_status:master` |
| [Update a webinar survey](https://developers.zoom.us/docs/api/meetings/ "operation/webinarSurveyUpdate") | `webinar:update:survey`, `webinar:update:survey:admin` |
| [Update a webinar survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarSurveyUpdate") | `webinar:update:survey:master` |
| [Delete a webinar registrant](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarRegistrant") | `webinar:delete:registrant`, `webinar:delete:registrant:admin` |
| [Delete a webinar registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteWebinarRegistrant") | `webinar:delete:registrant:master` |
| [List webinar participants](https://developers.zoom.us/docs/api/meetings/ "operation/listWebinarParticipants") | `webinar:read:list_past_participants:admin`, `webinar:read:list_past_participants` |
| [Create a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ "operation/createWebinarBrandingNameTag") | `webinar:write:branding_name_tag`, `webinar:write:branding_name_tag:admin` |
| [Create a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ma/ "operation/createWebinarBrandingNameTag") | `webinar:write:branding_name_tag:master` |
| [List webinar registrants](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrants") | `webinar:read:list_registrants`, `webinar:read:list_registrants:admin` |
| [List webinar registrants](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrants") | `webinar:read:list_registrants:master` |
| [Delete a live webinar message](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarChatMessageById") | `webinar:delete:live_webinar_chat_message`, `webinar:delete:live_webinar_chat_message:admin` |

## Zoom Phone


### Accounts

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete phone numbers for an account's customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/deleteOutboundCallerNumbers") | `phone:delete:customized_number:admin` |
| [Delete phone numbers for an account's customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteOutboundCallerNumbers") | `phone:delete:customized_number:master` |
| [Add phone numbers for an account's customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/addOutboundCallerNumbers") | `phone:write:customized_number:admin` |
| [Add phone numbers for an account's customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/addOutboundCallerNumbers") | `phone:write:customized_number:master` |
| [List an account's customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listCustomizeOutboundCallerNumbers") | `phone:read:list_customized_number:admin` |
| [List an account's customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCustomizeOutboundCallerNumbers") | `phone:read:list_customized_number:master` |
| [List an account's Zoom Phone settings](https://developers.zoom.us/docs/api/phone/ "operation/listZoomPhoneAccountSettings") | `phone:read:list_account_settings:admin` |
| [List an account's Zoom Phone settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/listZoomPhoneAccountSettings") | `phone:read:list_account_settings:master` |

### Alerts

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete an alert setting](https://developers.zoom.us/docs/api/phone/ "operation/DeleteAnAlertSetting") | `phone:delete:alert_setting:admin` |
| [Delete an alert setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteAnAlertSetting") | `phone:delete:alert_setting:master` |
| [Get alert setting details](https://developers.zoom.us/docs/api/phone/ "operation/GetAlertSettingDetails") | `phone:read:alert_setting:admin` |
| [Get alert setting details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAlertSettingDetails") | `phone:read:alert_setting:master` |
| [List alert settings with paging query](https://developers.zoom.us/docs/api/phone/ "operation/ListAlertSettingsWithPagingQuery") | `phone:read:list_alert_settings:admin` |
| [List alert settings with paging query](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListAlertSettingsWithPagingQuery") | `phone:read:list_alert_settings:master` |
| [Add an alert setting](https://developers.zoom.us/docs/api/phone/ "operation/AddAnAlertSetting") | `phone:write:alert_setting:admin` |
| [Add an alert setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAnAlertSetting") | `phone:write:alert_setting:master` |
| [Update an alert setting](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAnAlertSetting") | `phone:patch:alert_setting:admin` |
| [Update an alert setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAnAlertSetting") | `phone:patch:alert_setting:master` |

### Audio Library

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete an audio item](https://developers.zoom.us/docs/api/phone/ "operation/DeleteAudioItem") | `phone:delete:audio`, `phone:delete:audio:admin` |
| [Delete an audio item](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteAudioItem") | `phone:delete:audio:master` |
| [Add audio items](https://developers.zoom.us/docs/api/phone/ "operation/AddAudioItem") | `phone:write:batch_audios`, `phone:write:batch_audios:admin` |
| [Add audio items](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAudioItem") | `phone:write:batch_audios:master` |
| [Update an audio item](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAudioItem") | `phone:update:audio`, `phone:update:audio:admin` |
| [Update an audio item](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAudioItem") | `phone:update:audio:master` |
| [Add an audio item for text-to-speech conversion](https://developers.zoom.us/docs/api/phone/ "operation/AddAnAudio") | `phone:write:audio`, `phone:write:audio:admin` |
| [Add an audio item for text-to-speech conversion](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAnAudio") | `phone:write:audio:master` |
| [Get an audio item](https://developers.zoom.us/docs/api/phone/ "operation/GetAudioItem") | `phone:read:audio`, `phone:read:audio:admin` |
| [Get an audio item](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAudioItem") | `phone:read:audio:master` |
| [List audio items](https://developers.zoom.us/docs/api/phone/ "operation/ListAudioItems") | `phone:read:list_audios`, `phone:read:list_audios:admin` |
| [List audio items](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListAudioItems") | `phone:read:list_audios:master` |

### Auto Receptionists

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete a non-primary auto receptionist](https://developers.zoom.us/docs/api/phone/ "operation/deleteAutoReceptionist") | `phone:delete:auto_receptionist:admin` |
| [Delete a non-primary auto receptionist](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteAutoReceptionist") | `phone:delete:auto_receptionist:master` |
| [Unassign all phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/unassignAllPhoneNumsAutoReceptionist") | `phone:delete:auto_receptionist_number:admin` |
| [Unassign all phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignAllPhoneNumsAutoReceptionist") | `phone:delete:auto_receptionist_number:master` |
| [Get an auto receptionist](https://developers.zoom.us/docs/api/phone/ "operation/getAutoReceptionistDetail") | `phone:read:auto_receptionist:admin` |
| [Get an auto receptionist](https://developers.zoom.us/docs/api/phone/ma/ "operation/getAutoReceptionistDetail") | `phone:read:auto_receptionist:master` |
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ "operation/unassignAPhoneNumAutoReceptionist") | `phone:delete:auto_receptionist_number:admin` |
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignAPhoneNumAutoReceptionist") | `phone:delete:auto_receptionist_number:master` |
| [Update an auto receptionist policy](https://developers.zoom.us/docs/api/phone/ "operation/updateAutoReceptionistPolicy") | `phone:update:auto_receptionist_policy:admin` |
| [Update an auto receptionist policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAutoReceptionistPolicy") | `phone:update:auto_receptionist_policy:master` |
| [Update an auto receptionist](https://developers.zoom.us/docs/api/phone/ "operation/updateAutoReceptionist") | `phone:update:auto_receptionist:admin` |
| [Update an auto receptionist](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAutoReceptionist") | `phone:update:auto_receptionist:master` |
| [Add a policy subsetting](https://developers.zoom.us/docs/api/phone/ "operation/AddPolicy") | `phone:write:auto_receptionist_policy:admin` |
| [Add a policy subsetting](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddPolicy") | `phone:write:auto_receptionist_policy:master` |
| [List auto receptionists](https://developers.zoom.us/docs/api/phone/ "operation/listAutoReceptionists") | `phone:read:list_auto_receptionists:admin` |
| [List auto receptionists](https://developers.zoom.us/docs/api/phone/ma/ "operation/listAutoReceptionists") | `phone:read:list_auto_receptionists:master` |
| [Add an auto receptionist](https://developers.zoom.us/docs/api/phone/ "operation/addAutoReceptionist") | `phone:write:auto_receptionist:admin` |
| [Add an auto receptionist](https://developers.zoom.us/docs/api/phone/ma/ "operation/addAutoReceptionist") | `phone:write:auto_receptionist:master` |
| [Delete a policy subsetting](https://developers.zoom.us/docs/api/phone/ "operation/DeletePolicy") | `phone:delete:auto_receptionist_policy:admin` |
| [Delete a policy subsetting](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeletePolicy") | `phone:delete:auto_receptionist_policy:master` |
| [Assign phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumbersAutoReceptionist") | `phone:write:auto_receptionist_number:admin` |
| [Assign phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneNumbersAutoReceptionist") | `phone:write:auto_receptionist_number:master` |
| [Get an auto receptionist policy](https://developers.zoom.us/docs/api/phone/ "operation/getAutoReceptionistsPolicy") | `phone:read:auto_receptionist_policy:admin` |
| [Get an auto receptionist policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/getAutoReceptionistsPolicy") | `phone:read:auto_receptionist_policy:master` |
| [Update a policy subsetting](https://developers.zoom.us/docs/api/phone/ "operation/updatePolicy") | `phone:update:auto_receptionist_policy:admin` |
| [Update a policy subsetting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updatePolicy") | `phone:update:auto_receptionist_policy:master` |

### Billing Account

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get billing account details](https://developers.zoom.us/docs/api/phone/ "operation/GetABillingAccount") | `phone:read:billing_account:admin` |
| [Get billing account details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetABillingAccount") | `phone:read:billing_account:master` |
| [List billing accounts](https://developers.zoom.us/docs/api/phone/ "operation/listBillingAccount") | `phone:read:list_billing_accounts:admin` |
| [List billing accounts](https://developers.zoom.us/docs/api/phone/ma/ "operation/listBillingAccount") | `phone:read:list_billing_accounts:master` |

### Blocked List

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update a blocked list](https://developers.zoom.us/docs/api/phone/ "operation/updateBlockedList") | `phone:update:blocked_list:admin` |
| [Update a blocked list](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateBlockedList") | `phone:update:blocked_list:master` |
| [List blocked lists](https://developers.zoom.us/docs/api/phone/ "operation/listBlockedList") | `phone:read:list_blocked_lists:admin` |
| [List blocked lists](https://developers.zoom.us/docs/api/phone/ma/ "operation/listBlockedList") | `phone:read:list_blocked_lists:master` |
| [Create a blocked list](https://developers.zoom.us/docs/api/phone/ "operation/addAnumberToBlockedList") | `phone:write:blocked_list:admin` |
| [Create a blocked list](https://developers.zoom.us/docs/api/phone/ma/ "operation/addAnumberToBlockedList") | `phone:write:blocked_list:master` |
| [Get blocked list details](https://developers.zoom.us/docs/api/phone/ "operation/getABlockedList") | `phone:read:blocked_list:admin` |
| [Get blocked list details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getABlockedList") | `phone:read:blocked_list:master` |
| [Delete a blocked list](https://developers.zoom.us/docs/api/phone/ "operation/deleteABlockedList") | `phone:delete:blocked_list:admin` |
| [Delete a blocked list](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteABlockedList") | `phone:delete:blocked_list:master` |

### Call Handling

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update a call handling setting](https://developers.zoom.us/docs/api/phone/ "operation/updateCallHandling") | `phone:update:call_handling_setting:admin` |
| [Update a call handling setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateCallHandling") | `phone:update:call_handling_setting:master` |
| [Add a call handling setting](https://developers.zoom.us/docs/api/phone/ "operation/addCallHandling") | `phone:write:call_handling_setting:admin` |
| [Add a call handling setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/addCallHandling") | `phone:write:call_handling_setting:master` |
| [Delete a call handling setting](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallHandling") | `phone:delete:call_handling_setting:admin` |
| [Delete a call handling setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCallHandling") | `phone:delete:call_handling_setting:master` |
| [Get call handling settings](https://developers.zoom.us/docs/api/phone/ "operation/getCallHandling") | `phone:read:list_call_handling_settings:admin` |
| [Get call handling settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallHandling") | `phone:read:list_call_handling_settings:master` |

### Call Logs

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get call log details](https://developers.zoom.us/docs/api/phone/ "operation/getCallLogDetails") | `phone:read:call_log:admin` |
| [Get call log details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallLogDetails") | `phone:read:call_log:master` |
| [Get account's call history](https://developers.zoom.us/docs/api/phone/ "operation/accountCallHistory") | `phone:read:list_call_logs:admin` |
| [Get account's call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountCallHistory") | `phone:read:list_call_logs:master` |
| [Get call history](https://developers.zoom.us/docs/api/phone/ "operation/getCallPath") | `phone:read:call_log:admin` |
| [Get call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallPath") | `phone:read:call_log:master` |
| [Get call history detail](https://developers.zoom.us/docs/api/phone/ "operation/getCallHistoryDetail") | `phone:read:call_log:admin` |
| [Get call history detail](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallHistoryDetail") | `phone:read:call_log:master` |
| [Delete a user's call log](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallLog") | `phone:delete:call_log`, `phone:delete:call_log:admin` |
| [Delete a user's call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCallLog") | `phone:delete:call_log:master` |
| [Get User AI Call Summary Detail](https://developers.zoom.us/docs/api/phone/ "operation/getUserAICallSummary") | `phone:read:ai_call_summary`, `phone:read:ai_call_summary:admin` |
| [Get User AI Call Summary Detail](https://developers.zoom.us/docs/api/phone/ma/ "operation/getUserAICallSummary") | `phone:read:ai_call_summary:master` |
| [Get user's call history](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserCallHistory") | `phone:read:list_call_logs:admin`, `phone:read:list_call_logs` |
| [Get user's call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserCallHistory") | `phone:read:list_call_logs:master` |
| [Delete a user's call history](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserCallHistory") | `phone:delete:call_log`, `phone:delete:call_log:admin` |
| [Delete a user's call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUserCallHistory") | `phone:delete:call_log:master` |
| [Get account's call logs](https://developers.zoom.us/docs/api/phone/ "operation/accountCallLogs") | `phone:read:list_call_logs:admin` |
| [Get account's call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountCallLogs") | `phone:read:list_call_logs:master` |
| [Sync user's call history](https://developers.zoom.us/docs/api/phone/ "operation/syncUserCallHistory") | `phone:read:list_call_logs`, `phone:read:list_call_logs:admin` |
| [Sync user's call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/syncUserCallHistory") | `phone:read:list_call_logs:master` |
| [Add a client code to a call history](https://developers.zoom.us/docs/api/phone/ "operation/addClientCodeToCallHistory") | `phone:update:call_log:admin` |
| [Add a client code to a call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/addClientCodeToCallHistory") | `phone:update:call_log:master` |
| [Sync user's call logs](https://developers.zoom.us/docs/api/phone/ "operation/syncUserCallLogs") | `phone:read:list_call_logs`, `phone:read:list_call_logs:admin` |
| [Sync user's call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/syncUserCallLogs") | `phone:read:list_call_logs:master` |
| [Get user's call logs](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserCallLogs") | `phone:read:list_call_logs`, `phone:read:list_call_logs:admin` |
| [Get user's call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserCallLogs") | `phone:read:list_call_logs:master` |
| [Get call element](https://developers.zoom.us/docs/api/phone/ "operation/getCallElement") | `phone:read:call_log:admin` |
| [Get call element](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallElement") | `phone:read:call_log:master` |
| [Add a client code to a call log](https://developers.zoom.us/docs/api/phone/ "operation/addClientCodeToCallLog") | `phone:update:call_log:admin` |
| [Add a client code to a call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/addClientCodeToCallLog") | `phone:update:call_log:master` |

### Call Queues

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update a call queue's policy subsetting](https://developers.zoom.us/docs/api/phone/ "operation/updateCQPolicySubSetting") | `phone:update:call_queue_policy:admin` |
| [Update a call queue's policy subsetting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateCQPolicySubSetting") | `phone:update:call_queue_policy:master` |
| [Get call queue recordings](https://developers.zoom.us/docs/api/phone/ "operation/getCallQueueRecordings") | `phone:read:list_call_queue_recordings:admin` |
| [Get call queue recordings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallQueueRecordings") | `phone:read:list_call_queue_recordings:master` |
| [Assign numbers to a call queue](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneToCallQueue") | `phone:write:call_queue_number:admin` |
| [Assign numbers to a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneToCallQueue") | `phone:write:call_queue_number:master` |
| [List call queue members](https://developers.zoom.us/docs/api/phone/ "operation/listCallQueueMembers") | `phone:read:list_call_queue_members:admin` |
| [List call queue members](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCallQueueMembers") | `phone:read:list_call_queue_members:master` |
| [Unassign a member](https://developers.zoom.us/docs/api/phone/ "operation/unassignMemberFromCallQueue") | `phone:delete:call_queue_member:admin` |
| [Unassign a member](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignMemberFromCallQueue") | `phone:delete:call_queue_member:master` |
| [List call queues](https://developers.zoom.us/docs/api/phone/ "operation/listCallQueues") | `phone:read:list_call_queues:admin` |
| [List call queues](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCallQueues") | `phone:read:list_call_queues:master` |
| [List call queue analytics](https://developers.zoom.us/docs/api/phone/ "operation/callqueueanalytics") | `phone:read:list_call_queues:admin` |
| [List call queue analytics](https://developers.zoom.us/docs/api/phone/ma/ "operation/callqueueanalytics") | `phone:read:list_call_queues:master` |
| [Create a call queue](https://developers.zoom.us/docs/api/phone/ "operation/createCallQueue") | `phone:write:call_queue:admin` |
| [Create a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/createCallQueue") | `phone:write:call_queue:master` |
| [Unassign all members](https://developers.zoom.us/docs/api/phone/ "operation/unassignAllMembers") | `phone:delete:call_queue_member:admin` |
| [Unassign all members](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignAllMembers") | `phone:delete:call_queue_member:master` |
| [Add a policy subsetting to a call queue](https://developers.zoom.us/docs/api/phone/ "operation/addCQPolicySubSetting") | `phone:write:call_queue_policy:admin` |
| [Add a policy subsetting to a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/addCQPolicySubSetting") | `phone:write:call_queue_policy:master` |
| [Add members to a call queue](https://developers.zoom.us/docs/api/phone/ "operation/addMembersToCallQueue") | `phone:write:call_queue_member:admin` |
| [Add members to a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/addMembersToCallQueue") | `phone:write:call_queue_member:master` |
| [Delete a call queue](https://developers.zoom.us/docs/api/phone/ "operation/deleteACallQueue") | `phone:delete:call_queue:admin` |
| [Delete a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteACallQueue") | `phone:delete:call_queue:master` |
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ "operation/unAssignPhoneNumCallQueue") | `phone:delete:call_queue_number:admin` |
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/unAssignPhoneNumCallQueue") | `phone:delete:call_queue_number:master` |
| [Get call queue details](https://developers.zoom.us/docs/api/phone/ "operation/getACallQueue") | `phone:read:call_queue:admin` |
| [Get call queue details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getACallQueue") | `phone:read:call_queue:master` |
| [Update call queue details](https://developers.zoom.us/docs/api/phone/ "operation/updateCallQueue") | `phone:update:call_queue:admin` |
| [Unassign all phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/unassignAPhoneNumCallQueue") | `phone:delete:call_queue_number:admin` |
| [Unassign all phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignAPhoneNumCallQueue") | `phone:delete:call_queue_number:master` |
| [Delete a CQ policy setting](https://developers.zoom.us/docs/api/phone/ "operation/removeCQPolicySubSetting") | `phone:delete:call_queue_policy:admin` |
| [Delete a CQ policy setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeCQPolicySubSetting") | `phone:delete:call_queue_policy:master` |

### Carrier Reseller

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listCRPhoneNumbers") | `phone:read:list_carrier_numbers:admin` |
| [List phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCRPhoneNumbers") | `phone:read:list_carrier_numbers:master` |
| [Delete a phone number](https://developers.zoom.us/docs/api/phone/ "operation/deleteCRPhoneNumber") | `phone:delete:carrier_number:admin` |
| [Delete a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCRPhoneNumber") | `phone:delete:carrier_number:master` |
| [Create phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/createCRPhoneNumbers") | `phone:write:carrier_number:admin` |
| [Create phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/createCRPhoneNumbers") | `phone:write:carrier_number:master` |
| [Activate phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/activeCRPhoneNumbers") | `phone:update:carrier_number:admin` |
| [Activate phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/activeCRPhoneNumbers") | `phone:update:carrier_number:master` |

### Common Areas

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Assign phone numbers to a common area](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumbersToCommonArea") | `phone:write:common_area_number:admin` |
| [Assign phone numbers to a common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneNumbersToCommonArea") | `phone:write:common_area_number:master` |
| [Add a common area](https://developers.zoom.us/docs/api/phone/ "operation/addCommonArea") | `phone:write:common_area:admin` |
| [Add a common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/addCommonArea") | `phone:write:common_area:master` |
| [Assign calling plans to a common area](https://developers.zoom.us/docs/api/phone/ "operation/assignCallingPlansToCommonArea") | `phone:write:common_area_calling_plan:admin` |
| [Assign calling plans to a common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignCallingPlansToCommonArea") | `phone:write:common_area_calling_plan:master` |
| [List common areas](https://developers.zoom.us/docs/api/phone/ "operation/listCommonAreas") | `phone:read:common_area:admin` |
| [List common areas](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCommonAreas") | `phone:read:common_area:master` |
| [Delete common area setting](https://developers.zoom.us/docs/api/phone/ "operation/deleteCommonAreaSetting") | `phone:delete:common_area_setting:admin` |
| [Delete common area setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCommonAreaSetting") | `phone:delete:common_area_setting:master` |
| [Apply template to common areas](https://developers.zoom.us/docs/api/phone/ "operation/ApplyTemplatetoCommonAreas") | `phone:write:apply_template_to_common_areas:admin` |
| [Apply template to common areas](https://developers.zoom.us/docs/api/phone/ma/ "operation/ApplyTemplatetoCommonAreas") | `phone:write:apply_template_to_common_areas:master` |
| [Delete a common area](https://developers.zoom.us/docs/api/phone/ "operation/deleteCommonArea") | `phone:delete:common_area:admin` |
| [Delete a common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCommonArea") | `phone:delete:common_area:master` |
| [Get common area details](https://developers.zoom.us/docs/api/phone/ "operation/getACommonArea") | `phone:read:common_area:admin` |
| [Get common area details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getACommonArea") | `phone:read:common_area:master` |
| [Get common area settings](https://developers.zoom.us/docs/api/phone/ "operation/getCommonAreaSettings") | `phone:read:list_common_area_settings:admin` |
| [Get common area settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCommonAreaSettings") | `phone:read:list_common_area_settings:master` |
| [Unassign a calling plan from the common area](https://developers.zoom.us/docs/api/phone/ "operation/unassignCallingPlansFromCommonArea") | `phone:delete:common_area_calling_plan:admin` |
| [Unassign a calling plan from the common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignCallingPlansFromCommonArea") | `phone:delete:common_area_calling_plan:master` |
| [Add common area setting](https://developers.zoom.us/docs/api/phone/ "operation/AddCommonAreaSetting") | `phone:write:common_area_setting:admin` |
| [Add common area setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddCommonAreaSetting") | `phone:write:common_area_setting:master` |
| [List activation codes](https://developers.zoom.us/docs/api/phone/ "operation/listActivationCodes") | `phone:read:list_common_area_activation_codes:admin` |
| [List activation codes](https://developers.zoom.us/docs/api/phone/ma/ "operation/listActivationCodes") | `phone:read:list_common_area_activation_codes:master` |
| [Generate activation codes for common areas](https://developers.zoom.us/docs/api/phone/ "operation/Generateactivationcodesforcommonareas") | `phone:write:common_area:admin` |
| [Generate activation codes for common areas](https://developers.zoom.us/docs/api/phone/ma/ "operation/Generateactivationcodesforcommonareas") | `phone:write:common_area:master` |
| [Unassign phone numbers from common area](https://developers.zoom.us/docs/api/phone/ "operation/unassignPhoneNumbersFromCommonArea") | `phone:delete:common_area_number:admin` |
| [Unassign phone numbers from common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignPhoneNumbersFromCommonArea") | `phone:delete:common_area_number:master` |
| [Update common area](https://developers.zoom.us/docs/api/phone/ "operation/updateCommonArea") | `phone:update:common_area:admin` |
| [Update common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateCommonArea") | `phone:update:common_area:master` |
| [Update common area pin code](https://developers.zoom.us/docs/api/phone/ "operation/UpdateCommonAreaPinCode") | `phone:update:common_area:admin` |
| [Update common area pin code](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateCommonAreaPinCode") | `phone:update:common_area:master` |
| [Update common area setting](https://developers.zoom.us/docs/api/phone/ "operation/UpdateCommonAreaSetting") | `phone:update:common_area_setting:admin` |
| [Update common area setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateCommonAreaSetting") | `phone:update:common_area_setting:master` |

### Dashboard

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List detectable personal location users](https://developers.zoom.us/docs/api/phone/ "operation/listUserDetectablePersonalLocation") | `phone:read:detectable_personal_location:admin` |
| [List detectable personal location users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserDetectablePersonalLocation") | `phone:read:detectable_personal_location:master` |
| [List real time location for users](https://developers.zoom.us/docs/api/phone/ "operation/listUserRealtimeLocation") | `phone:read:realtime_location_users:admin` |
| [List real time location for users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserRealtimeLocation") | `phone:read:realtime_location_users:master` |
| [List real time location for IP phones](https://developers.zoom.us/docs/api/phone/ "operation/listPhoneRealtimelocation") | `phone:read:realtime_location_devices:admin` |
| [List real time location for IP phones](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhoneRealtimelocation") | `phone:read:realtime_location_devices:master` |
| [List default emergency address users](https://developers.zoom.us/docs/api/phone/ "operation/listUserDefaultEmergencyAddress") | `phone:read:default_emergency_address:admin` |
| [List default emergency address users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserDefaultEmergencyAddress") | `phone:read:default_emergency_address:master` |
| [List users permission for location sharing](https://developers.zoom.us/docs/api/phone/ "operation/listUserLocationSharingPermission") | `phone:read:location_sharing_permission:admin` |
| [List users permission for location sharing](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserLocationSharingPermission") | `phone:read:location_sharing_permission:master` |
| [List nomadic emergency services users](https://developers.zoom.us/docs/api/phone/ "operation/listUserNomadicEmergencyServices") | `phone:read:nomadic_emergency_services:admin` |
| [List nomadic emergency services users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserNomadicEmergencyServices") | `phone:read:nomadic_emergency_services:master` |
| [Get call QoS](https://developers.zoom.us/docs/api/phone/ "operation/getCallQoS") | `phone:read:call_qos:admin` |
| [Get call QoS](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallQoS") | `phone:read:call_qos:master` |
| [Get call details from call log](https://developers.zoom.us/docs/api/phone/ "operation/getCallLogMetricsDetails") | `phone:read:call_log:admin` |
| [Get call details from call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallLogMetricsDetails") | `phone:read:call_log:master` |
| [List past call metrics](https://developers.zoom.us/docs/api/phone/ "operation/listPastCallMetrics") | `phone:read:list_call_logs:admin` |
| [List past call metrics](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPastCallMetrics") | `phone:read:list_call_logs:master` |
| [List call logs](https://developers.zoom.us/docs/api/phone/ "operation/listCallLogsMetrics") | `phone:read:list_call_logs:admin` |
| [List call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCallLogsMetrics") | `phone:read:list_call_logs:master` |
| [List tracked locations](https://developers.zoom.us/docs/api/phone/ "operation/listTrackedLocations") | `phone:read:list_tracked_locations:admin` |
| [List tracked locations](https://developers.zoom.us/docs/api/phone/ma/ "operation/listTrackedLocations") | `phone:read:list_tracked_locations:master` |

### Device Line Keys

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get device line keys information](https://developers.zoom.us/docs/api/phone/ "operation/listDeviceLineKeySetting") | `phone:read:device_line_keys`, `phone:read:device_line_keys:admin` |
| [Get device line keys information](https://developers.zoom.us/docs/api/phone/ma/ "operation/listDeviceLineKeySetting") | `phone:read:device_line_keys:master` |
| [Batch update device line key position](https://developers.zoom.us/docs/api/phone/ "operation/batchUpdateDeviceLineKeySetting") | `phone:update:device_line_keys`, `phone:update:device_line_keys:admin` |
| [Batch update device line key position](https://developers.zoom.us/docs/api/phone/ma/ "operation/batchUpdateDeviceLineKeySetting") | `phone:update:device_line_keys:master` |

### Dial by Name Directory

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete users from a directory](https://developers.zoom.us/docs/api/phone/ "operation/DeleteUsersFromDirectory") | `phone:delete:directory:admin` |
| [Delete users from a directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteUsersFromDirectory") | `phone:delete:directory:master` |
| [Delete users from a directory of a site](https://developers.zoom.us/docs/api/phone/ "operation/DeleteUsersFromDirectoryBySite") | `phone:delete:directory:admin` |
| [Delete users from a directory of a site](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteUsersFromDirectoryBySite") | `phone:delete:directory:master` |
| [List users in directory](https://developers.zoom.us/docs/api/phone/ "operation/ListUsersFromDirectory") | `phone:read:directory:admin` |
| [List users in directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListUsersFromDirectory") | `phone:read:directory:master` |
| [List users in a directory by site](https://developers.zoom.us/docs/api/phone/ "operation/ListUsersFromDirectoryBySite") | `phone:read:directory:admin` |
| [List users in a directory by site](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListUsersFromDirectoryBySite") | `phone:read:directory:master` |
| [Add users to a directory](https://developers.zoom.us/docs/api/phone/ "operation/AddUsersToDirectory") | `phone:write:directory:admin` |
| [Add users to a directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddUsersToDirectory") | `phone:write:directory:master` |
| [Add users to a directory of a site](https://developers.zoom.us/docs/api/phone/ "operation/AddUsersToDirectoryBySite") | `phone:write:directory:admin` |
| [Add users to a directory of a site](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddUsersToDirectoryBySite") | `phone:write:directory:master` |

### Emergency Addresses

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update an emergency address](https://developers.zoom.us/docs/api/phone/ "operation/updateEmergencyAddress") | `phone:update:emergency_address:admin` |
| [Update an emergency address](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateEmergencyAddress") | `phone:update:emergency_address:master` |
| [Delete an emergency address](https://developers.zoom.us/docs/api/phone/ "operation/deleteEmergencyAddress") | `phone:delete:emergency_address:admin` |
| [Delete an emergency address](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteEmergencyAddress") | `phone:delete:emergency_address:master` |
| [List emergency addresses](https://developers.zoom.us/docs/api/phone/ "operation/listEmergencyAddresses") | `phone:read:list_emergency_addresses:admin` |
| [List emergency addresses](https://developers.zoom.us/docs/api/phone/ma/ "operation/listEmergencyAddresses") | `phone:read:list_emergency_addresses:master` |
| [Add an emergency address](https://developers.zoom.us/docs/api/phone/ "operation/addEmergencyAddress") | `phone:write:emergency_address:admin` |
| [Add an emergency address](https://developers.zoom.us/docs/api/phone/ma/ "operation/addEmergencyAddress") | `phone:write:emergency_address:master` |
| [Get emergency address details](https://developers.zoom.us/docs/api/phone/ "operation/getEmergencyAddress") | `phone:read:emergency_address:admin` |
| [Get emergency address details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getEmergencyAddress") | `phone:read:emergency_address:master` |

### Emergency Service Locations

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List emergency service locations](https://developers.zoom.us/docs/api/phone/ "operation/listLocations") | `phone:read:list_emergency_locations:admin` |
| [List emergency service locations](https://developers.zoom.us/docs/api/phone/ma/ "operation/listLocations") | `phone:read:list_emergency_locations:master` |
| [Delete an emergency location](https://developers.zoom.us/docs/api/phone/ "operation/deleteLocation") | `phone:delete:emergency_location:admin` |
| [Delete an emergency location](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteLocation") | `phone:delete:emergency_location:master` |
| [Batch add emergency service locations](https://developers.zoom.us/docs/api/phone/ "operation/batchAddLocations") | `phone:write:batch_emergency_locations:admin` |
| [Batch add emergency service locations](https://developers.zoom.us/docs/api/phone/ma/ "operation/batchAddLocations") | `phone:write:batch_emergency_locations:master` |
| [Update emergency service location](https://developers.zoom.us/docs/api/phone/ "operation/updateLocation") | `phone:update:emergency_location:admin` |
| [Update emergency service location](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateLocation") | `phone:update:emergency_location:master` |
| [Add an emergency service location](https://developers.zoom.us/docs/api/phone/ "operation/addLocation") | `phone:write:emergency_location:admin` |
| [Add an emergency service location](https://developers.zoom.us/docs/api/phone/ma/ "operation/addLocation") | `phone:write:emergency_location:master` |
| [Get emergency service location details](https://developers.zoom.us/docs/api/phone/ "operation/getLocation") | `phone:read:emergency_location:admin` |
| [Get emergency service location details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getLocation") | `phone:read:emergency_location:master` |

### External Contacts

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List external contacts](https://developers.zoom.us/docs/api/phone/ "operation/listExternalContacts") | `phone:read:list_external_contacts:admin` |
| [List external contacts](https://developers.zoom.us/docs/api/phone/ma/ "operation/listExternalContacts") | `phone:read:list_external_contacts:master` |
| [Add an external contact](https://developers.zoom.us/docs/api/phone/ "operation/addExternalContact") | `phone:write:external_contact:admin` |
| [Add an external contact](https://developers.zoom.us/docs/api/phone/ma/ "operation/addExternalContact") | `phone:write:external_contact:master` |
| [Update external contact](https://developers.zoom.us/docs/api/phone/ "operation/updateExternalContact") | `phone:update:external_contact:admin` |
| [Update external contact](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateExternalContact") | `phone:update:external_contact:master` |
| [Delete an external contact](https://developers.zoom.us/docs/api/phone/ "operation/deleteAExternalContact") | `phone:delete:external_contact:admin` |
| [Delete an external contact](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteAExternalContact") | `phone:delete:external_contact:master` |
| [Get external contact details](https://developers.zoom.us/docs/api/phone/ "operation/getAExternalContact") | `phone:read:external_contact:admin` |
| [Get external contact details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getAExternalContact") | `phone:read:external_contact:master` |

### Fax

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get extension's fax logs](https://developers.zoom.us/docs/api/phone/ "operation/Getuser'sfaxlogs") | `phone:read:list_fax_log`, `phone:read:list_fax_log:admin` |
| [Get extension's fax logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/Getuser'sfaxlogs") | `phone:read:list_fax_log:master` |
| [Download fax file](https://developers.zoom.us/docs/api/phone/ "operation/Downloadfaxfile") | `phone:read:fax_log`, `phone:read:fax_log:admin` |
| [Download fax file](https://developers.zoom.us/docs/api/phone/ma/ "operation/Downloadfaxfile") | `phone:read:fax_log:master` |
| [Get account's fax logs](https://developers.zoom.us/docs/api/phone/ "operation/GetAccount'sFaxLogs") | `phone:read:list_fax_log:admin` |
| [Get account's fax logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAccount'sFaxLogs") | `phone:read:list_fax_log:master` |
| [Get fax log details](https://developers.zoom.us/docs/api/phone/ "operation/GetFaxLogDetails") | `phone:read:list_fax_log:admin` |
| [Get fax log details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetFaxLogDetails") | `phone:read:list_fax_log:master` |
| [Send fax](https://developers.zoom.us/docs/api/phone/ "operation/SendEFax") | `phone:write:send_fax`, `phone:write:send_fax:admin` |
| [Send fax](https://developers.zoom.us/docs/api/phone/ma/ "operation/SendEFax") | `phone:write:send_fax:master` |
| [Upload fax file](https://developers.zoom.us/docs/api/phone/ "operation/UploadFaxFiles") | `phone:write:send_fax`, `phone:write:send_fax:admin` |
| [Upload fax file](https://developers.zoom.us/docs/api/phone/ma/ "operation/UploadFaxFiles") | `phone:write:send_fax:master` |

### Firmware Update Rules

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get firmware update rule information](https://developers.zoom.us/docs/api/phone/ "operation/GetFirmwareRuleDetail") | `phone:read:firmware_update_rule:admin` |
| [Get firmware update rule information](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetFirmwareRuleDetail") | `phone:read:firmware_update_rule:master` |
| [Delete firmware update rule](https://developers.zoom.us/docs/api/phone/ "operation/DeleteFirmwareUpdateRule") | `phone:delete:firmware_update_rule:admin` |
| [Delete firmware update rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteFirmwareUpdateRule") | `phone:delete:firmware_update_rule:master` |
| [List firmware update rules](https://developers.zoom.us/docs/api/phone/ "operation/ListFirmwareRules") | `phone:read:list_firmware_update_rules:admin` |
| [List firmware update rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListFirmwareRules") | `phone:read:list_firmware_update_rules:master` |
| [Update firmware update rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateFirmwareRule") | `phone:update:firmware_update_rule:admin` |
| [Update firmware update rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateFirmwareRule") | `phone:update:firmware_update_rule:master` |
| [Add a firmware update rule](https://developers.zoom.us/docs/api/phone/ "operation/AddFirmwareRule") | `phone:write:firmware_update_rule:admin` |
| [Add a firmware update rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddFirmwareRule") | `phone:write:firmware_update_rule:master` |
| [List updatable firmwares](https://developers.zoom.us/docs/api/phone/ "operation/ListFirmwares") | `phone:read:list_firmwares:admin` |
| [List updatable firmwares](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListFirmwares") | `phone:read:list_firmwares:master` |

### Group Call Pickup

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update the group call pickup information](https://developers.zoom.us/docs/api/phone/ "operation/updateGCP") | `phone:update:call_pickup_group:admin` |
| [Update the group call pickup information](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateGCP") | `phone:update:call_pickup_group:master` |
| [List call pickup group members](https://developers.zoom.us/docs/api/phone/ "operation/listGCPMembers") | `phone:read:call_pickup_group_member:admin` |
| [List call pickup group members](https://developers.zoom.us/docs/api/phone/ma/ "operation/listGCPMembers") | `phone:read:call_pickup_group_member:master` |
| [List group call pickup objects](https://developers.zoom.us/docs/api/phone/ "operation/listGCP") | `phone:read:list_call_pickup_groups:admin` |
| [List group call pickup objects](https://developers.zoom.us/docs/api/phone/ma/ "operation/listGCP") | `phone:read:list_call_pickup_groups:master` |
| [Delete group call pickup objects](https://developers.zoom.us/docs/api/phone/ "operation/deleteGCP") | `phone:delete:call_pickup_group:admin` |
| [Delete group call pickup objects](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteGCP") | `phone:delete:call_pickup_group:master` |
| [Add a group call pickup object](https://developers.zoom.us/docs/api/phone/ "operation/addGCP") | `phone:write:call_pickup_group:admin` |
| [Add a group call pickup object](https://developers.zoom.us/docs/api/phone/ma/ "operation/addGCP") | `phone:write:call_pickup_group:master` |
| [Get call pickup group by ID](https://developers.zoom.us/docs/api/phone/ "operation/GetGCP") | `phone:read:call_pickup_group:admin` |
| [Get call pickup group by ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetGCP") | `phone:read:call_pickup_group:master` |
| [Add members to a call pickup group](https://developers.zoom.us/docs/api/phone/ "operation/addGCPMembers") | `phone:write:call_pickup_group_member:admin` |
| [Add members to a call pickup group](https://developers.zoom.us/docs/api/phone/ma/ "operation/addGCPMembers") | `phone:write:call_pickup_group_member:master` |
| [Remove members from call pickup group](https://developers.zoom.us/docs/api/phone/ "operation/removeGCPMembers") | `phone:delete:call_pickup_group_member:admin` |
| [Remove members from call pickup group](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeGCPMembers") | `phone:delete:call_pickup_group_member:master` |

### Groups

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get group policy details](https://developers.zoom.us/docs/api/phone/ "operation/GetGroupPolicyDetails") | `phone:read:group_policy:admin` |
| [Get group policy details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetGroupPolicyDetails") | `phone:read:group_policy:master` |
| [Get group phone settings](https://developers.zoom.us/docs/api/phone/ "operation/getGroupPhoneSettings") | `phone:read:group_setting:admin` |
| [Get group phone settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getGroupPhoneSettings") | `phone:read:group_setting:master` |
| [Update group policy](https://developers.zoom.us/docs/api/phone/ "operation/updateGroupPolicy") | `phone:update:group_policy:admin` |
| [Update group policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateGroupPolicy") | `phone:update:group_policy:master` |

### IVR

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get auto receptionist IVR](https://developers.zoom.us/docs/api/phone/ "operation/getAutoReceptionistIVR") | `phone:read:auto_receptionist_ivr:admin` |
| [Get auto receptionist IVR](https://developers.zoom.us/docs/api/phone/ma/ "operation/getAutoReceptionistIVR") | `phone:read:auto_receptionist_ivr:master` |
| [Update auto receptionist IVR](https://developers.zoom.us/docs/api/phone/ "operation/updateAutoReceptionistIVR") | `phone:update:auto_receptionist_ivr:admin` |
| [Update auto receptionist IVR](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAutoReceptionistIVR") | `phone:update:auto_receptionist_ivr:master` |

### Inbound Blocked List

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/DeleteExtensiontLevelInboundBlockRules") | `phone:delete:extension_inbound_block_rule:admin`, `phone:delete:extension_inbound_block_rule` |
| [Delete an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteExtensiontLevelInboundBlockRules") | `phone:delete:extension_inbound_block_rule:master` |
| [Add an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/AddAccountLevelInboundBlockRules") | `phone:write:inbound_block_rule:admin` |
| [Add an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAccountLevelInboundBlockRules") | `phone:write:inbound_block_rule:master` |
| [Delete an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/DeleteAccountLevelInboundBlockRules") | `phone:delete:inbound_block_rule:admin` |
| [Delete an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteAccountLevelInboundBlockRules") | `phone:delete:inbound_block_rule:master` |
| [Mark a phone number as blocked for all extensions](https://developers.zoom.us/docs/api/phone/ "operation/MarkPhoneNumberAsBlockedForAllExtensions") | `phone:update:inbound_blocked_for_all:admin` |
| [Mark a phone number as blocked for all extensions](https://developers.zoom.us/docs/api/phone/ma/ "operation/MarkPhoneNumberAsBlockedForAllExtensions") | `phone:update:inbound_blocked_for_all:master` |
| [List an account's inbound block rules](https://developers.zoom.us/docs/api/phone/ "operation/ListAccountLevelInboundBlockRules") | `phone:read:list_inbound_block_rules:admin` |
| [List an account's inbound block rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListAccountLevelInboundBlockRules") | `phone:read:list_inbound_block_rules:master` |
| [List an extension's inbound block rules](https://developers.zoom.us/docs/api/phone/ "operation/ListExtensionLevelInboundBlockRules") | `phone:read:list_extension_inbound_block_rules:admin`, `phone:read:list_extension_inbound_block_rules` |
| [List an extension's inbound block rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListExtensionLevelInboundBlockRules") | `phone:read:list_extension_inbound_block_rules:master` |
| [Delete an account's inbound blocked statistics](https://developers.zoom.us/docs/api/phone/ "operation/DeleteAccountLevelInboundBlockedStatistics") | `phone:delete:extension_inbound_block_rule_stat:admin` |
| [Delete an account's inbound blocked statistics](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteAccountLevelInboundBlockedStatistics") | `phone:delete:extension_inbound_block_rule_stat:master` |
| [Update an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAccountLevelInboundBlockRule") | `phone:update:inbound_block_rule:admin` |
| [Update an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAccountLevelInboundBlockRule") | `phone:update:inbound_block_rule:master` |
| [Add an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/AddExtensiontLevelInboundBlockRules") | `phone:write:extension_inbound_block_rule:admin`, `phone:write:extension_inbound_block_rule` |
| [Add an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddExtensiontLevelInboundBlockRules") | `phone:write:extension_inbound_block_rule:master` |
| [List an account's inbound blocked statistics](https://developers.zoom.us/docs/api/phone/ "operation/ListAccountLevelInboundBlockedStatistics") | `phone:read:list_extension_inbound_block_rules_stat:admin` |
| [List an account's inbound blocked statistics](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListAccountLevelInboundBlockedStatistics") | `phone:read:list_extension_inbound_block_rules_stat:master` |

### Line Keys

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get line key position and settings information](https://developers.zoom.us/docs/api/phone/ "operation/listLineKeySetting") | `phone:read:line_keys`, `phone:read:line_keys:admin` |
| [Get line key position and settings information](https://developers.zoom.us/docs/api/phone/ma/ "operation/listLineKeySetting") | `phone:read:line_keys:master` |
| [Delete a line key setting.](https://developers.zoom.us/docs/api/phone/ "operation/DeleteLineKey") | `phone:delete:line_keys`, `phone:delete:line_keys:admin` |
| [Delete a line key setting.](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteLineKey") | `phone:delete:line_keys:master` |
| [Batch update line key position and settings information](https://developers.zoom.us/docs/api/phone/ "operation/BatchUpdateLineKeySetting") | `phone:update:line_keys`, `phone:update:line_keys:admin` |
| [Batch update line key position and settings information](https://developers.zoom.us/docs/api/phone/ma/ "operation/BatchUpdateLineKeySetting") | `phone:update:line_keys:master` |

### Monitoring Groups

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Remove all monitors or monitored members from a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/removeMembers") | `phone:delete:monitoring_group_member:admin` |
| [Remove all monitors or monitored members from a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeMembers") | `phone:delete:monitoring_group_member:master` |
| [Get members of a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/listMembers") | `phone:read:list_monitoring_group_members:admin` |
| [Get members of a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/listMembers") | `phone:read:list_monitoring_group_members:master` |
| [Add members to a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/addMembers") | `phone:write:monitoring_group_member:admin` |
| [Add members to a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/addMembers") | `phone:write:monitoring_group_member:master` |
| [Delete a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/deleteMonitoringGroup") | `phone:delete:monitoring_group:admin` |
| [Delete a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteMonitoringGroup") | `phone:delete:monitoring_group:master` |
| [Get monitoring group by ID](https://developers.zoom.us/docs/api/phone/ "operation/getMonitoringGroupById") | `phone:read:monitoring_group:admin` |
| [Get monitoring group by ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/getMonitoringGroupById") | `phone:read:monitoring_group:master` |
| [Create a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/createMonitoringGroup") | `phone:write:monitoring_group:admin` |
| [Create a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/createMonitoringGroup") | `phone:write:monitoring_group:master` |
| [Get a list of monitoring groups on an account](https://developers.zoom.us/docs/api/phone/ "operation/listMonitoringGroup") | `phone:read:list_monitoring_groups:admin` |
| [Get a list of monitoring groups on an account](https://developers.zoom.us/docs/api/phone/ma/ "operation/listMonitoringGroup") | `phone:read:list_monitoring_groups:master` |
| [Remove a member from a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/removeMember") | `phone:delete:monitoring_group_member:admin` |
| [Remove a member from a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeMember") | `phone:delete:monitoring_group_member:master` |
| [Update a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/updateMonitoringGroup") | `phone:update:monitoring_group:admin` |
| [Update a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateMonitoringGroup") | `phone:update:monitoring_group:master` |

### Outbound Calling

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/AddCommonAreaOutboundCallingExceptionRule") | `phone:write:common_area_outbound_calling_rule:admin` |
| [Add common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddCommonAreaOutboundCallingExceptionRule") | `phone:write:common_area_outbound_calling_rule:master` |
| [Get site level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ "operation/GetSiteOutboundCallingCountriesAndRegions") | `phone:read:site_outbound_calling_rule:admin` |
| [Get site level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetSiteOutboundCallingCountriesAndRegions") | `phone:read:site_outbound_calling_rule:master` |
| [Get account level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ "operation/GetAccountOutboundCallingCountriesAndRegions") | `phone:read:list_outbound_calling_rules:admin` |
| [Get account level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAccountOutboundCallingCountriesAndRegions") | `phone:read:list_outbound_calling_rules:master` |
| [Update user level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ "operation/UpdateUserOutboundCallingCountriesOrRegions") | `phone:update:user_outbound_calling_rule:admin` |
| [Update user level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateUserOutboundCallingCountriesOrRegions") | `phone:update:user_outbound_calling_rule:master` |
| [Add user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/AddUserOutboundCallingExceptionRule") | `phone:write:user_outbound_calling_rule:admin` |
| [Add user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddUserOutboundCallingExceptionRule") | `phone:write:user_outbound_calling_rule:master` |
| [Delete site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteSiteOutboundCallingExceptionRule") | `phone:delete:site_outbound_calling_rule:admin` |
| [Delete site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteSiteOutboundCallingExceptionRule") | `phone:delete:site_outbound_calling_rule:master` |
| [Update site level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ "operation/UpdateSiteOutboundCallingCountriesOrRegions") | `phone:update:site_outbound_calling_rule:admin` |
| [Update site level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateSiteOutboundCallingCountriesOrRegions") | `phone:update:site_outbound_calling_rule:master` |
| [Delete account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteAccountOutboundCallingExceptionRule") | `phone:delete:outbound_calling_rule:admin` |
| [Delete account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteAccountOutboundCallingExceptionRule") | `phone:delete:outbound_calling_rule:master` |
| [List site level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ "operation/listSiteOutboundCallingExceptionRule") | `phone:read:site_outbound_calling_rule:admin` |
| [List site level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSiteOutboundCallingExceptionRule") | `phone:read:site_outbound_calling_rule:master` |
| [Add site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/AddSiteOutboundCallingExceptionRule") | `phone:write:site_outbound_calling_rule:admin` |
| [Add site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddSiteOutboundCallingExceptionRule") | `phone:write:site_outbound_calling_rule:master` |
| [Update user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateUserOutboundCallingExceptionRule") | `phone:update:user_outbound_calling_rule:admin` |
| [Update user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateUserOutboundCallingExceptionRule") | `phone:update:user_outbound_calling_rule:master` |
| [Update common area level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ "operation/UpdateCommonAreaOutboundCallingCountriesOrRegions") | `phone:update:common_area_outbound_calling_rule:admin` |
| [Update common area level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateCommonAreaOutboundCallingCountriesOrRegions") | `phone:update:common_area_outbound_calling_rule:master` |
| [Update account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAccountOutboundCallingExceptionRule") | `phone:update:outbound_calling_rule:admin` |
| [Update account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAccountOutboundCallingExceptionRule") | `phone:update:outbound_calling_rule:master` |
| [Add account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/AddAccountOutboundCallingExceptionRule") | `phone:write:outbound_calling_rule:admin` |
| [Add account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAccountOutboundCallingExceptionRule") | `phone:write:outbound_calling_rule:master` |
| [Update account level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAccountOutboundCallingCountriesOrRegions") | `phone:update:outbound_calling_rule:admin` |
| [Update account level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAccountOutboundCallingCountriesOrRegions") | `phone:update:outbound_calling_rule:master` |
| [Get user level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ "operation/GetUserOutboundCallingCountriesAndRegions") | `phone:read:user_outbound_calling_rule:admin` |
| [Get user level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetUserOutboundCallingCountriesAndRegions") | `phone:read:user_outbound_calling_rule:master` |
| [List account level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ "operation/listAccountOutboundCallingExceptionRule") | `phone:read:list_outbound_calling_rules:admin` |
| [List account level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listAccountOutboundCallingExceptionRule") | `phone:read:list_outbound_calling_rules:master` |
| [Delete common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteCommonAreaOutboundCallingExceptionRule") | `phone:delete:common_area_outbound_calling_rule:admin` |
| [Delete common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCommonAreaOutboundCallingExceptionRule") | `phone:delete:common_area_outbound_calling_rule:master` |
| [List common area level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ "operation/listCommonAreaOutboundCallingExceptionRule") | `phone:read:common_area_outbound_calling_rule:admin` |
| [List common area level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCommonAreaOutboundCallingExceptionRule") | `phone:read:common_area_outbound_calling_rule:master` |
| [Delete user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserOutboundCallingExceptionRule") | `phone:delete:user_outbound_calling_rule:admin` |
| [Delete user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUserOutboundCallingExceptionRule") | `phone:delete:user_outbound_calling_rule:master` |
| [Update common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateCommonAreaOutboundCallingExceptionRule") | `phone:update:common_area_outbound_calling_rule:admin` |
| [Update common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateCommonAreaOutboundCallingExceptionRule") | `phone:update:common_area_outbound_calling_rule:master` |
| [Get common area level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ "operation/GetCommonAreaOutboundCallingCountriesAndRegions") | `phone:read:common_area_outbound_calling_rule:admin` |
| [Get common area level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetCommonAreaOutboundCallingCountriesAndRegions") | `phone:read:common_area_outbound_calling_rule:master` |
| [Update site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateSiteOutboundCallingExceptionRule") | `phone:update:site_outbound_calling_rule:admin` |
| [Update site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateSiteOutboundCallingExceptionRule") | `phone:update:site_outbound_calling_rule:master` |
| [List user level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ "operation/listUserOutboundCallingExceptionRule") | `phone:read:user_outbound_calling_rule:admin` |
| [List user level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserOutboundCallingExceptionRule") | `phone:read:user_outbound_calling_rule:master` |

### Phone Devices

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List Smartphones](https://developers.zoom.us/docs/api/phone/ "operation/ListSmartphones") | `phone:read:list_devices:admin` |
| [List Smartphones](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListSmartphones") | `phone:read:list_devices:master` |
| [Assign an entity to a device](https://developers.zoom.us/docs/api/phone/ "operation/addExtensionsToADevice") | `phone:write:device_extension:admin` |
| [Assign an entity to a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/addExtensionsToADevice") | `phone:write:device_extension:master` |
| [Reboot a desk phone](https://developers.zoom.us/docs/api/phone/ "operation/rebootPhoneDevice") | `phone:write:reboot_device:admin` |
| [Reboot a desk phone](https://developers.zoom.us/docs/api/phone/ma/ "operation/rebootPhoneDevice") | `phone:write:reboot_device:master` |
| [Delete a device](https://developers.zoom.us/docs/api/phone/ "operation/deleteADevice") | `phone:delete:device:admin` |
| [Delete a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteADevice") | `phone:delete:device:master` |
| [Update provision template of a device](https://developers.zoom.us/docs/api/phone/ "operation/updateProvisionTemplateToDevice") | `phone:update:device_provision_template:admin` |
| [Update provision template of a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateProvisionTemplateToDevice") | `phone:update:device_provision_template:master` |
| [List devices](https://developers.zoom.us/docs/api/phone/ "operation/listPhoneDevices") | `phone:read:list_devices:admin` |
| [List devices](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhoneDevices") | `phone:read:list_devices:master` |
| [Sync deskphones](https://developers.zoom.us/docs/api/phone/ "operation/syncPhoneDevice") | `phone:write:sync_device:admin` |
| [Sync deskphones](https://developers.zoom.us/docs/api/phone/ma/ "operation/syncPhoneDevice") | `phone:write:sync_device:master` |
| [Add a device](https://developers.zoom.us/docs/api/phone/ "operation/addPhoneDevice") | `phone:write:device:admin` |
| [Add a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/addPhoneDevice") | `phone:write:device:master` |
| [Get device details](https://developers.zoom.us/docs/api/phone/ "operation/getADevice") | `phone:read:device:admin` |
| [Get device details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getADevice") | `phone:read:device:master` |
| [Update a device](https://developers.zoom.us/docs/api/phone/ "operation/updateADevice") | `phone:update:device:admin` |
| [Update a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateADevice") | `phone:update:device:master` |
| [Unassign an entity from the device](https://developers.zoom.us/docs/api/phone/ "operation/deleteExtensionFromADevice") | `phone:delete:device_extension:admin` |
| [Unassign an entity from the device](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteExtensionFromADevice") | `phone:delete:device_extension:master` |

### Phone Numbers

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update a phone number](https://developers.zoom.us/docs/api/phone/ "operation/updatePhoneNumberDetails") | `phone:update:number:admin` |
| [Update a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/updatePhoneNumberDetails") | `phone:update:number:master` |
| [Update a site's unassigned phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/updateSiteForUnassignedPhoneNumbers") | `phone:update:site_number:admin` |
| [Update a site's unassigned phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSiteForUnassignedPhoneNumbers") | `phone:update:site_number:master` |
| [Assign a phone number to a user](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumber") | `phone:write:user_number`, `phone:write:user_number:admin` |
| [Assign a phone number to a user](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneNumber") | `phone:write:user_number:master` |
| [Add BYOC phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/addBYOCNumber") | `phone:write:byo_carrier_number:admin` |
| [Add BYOC phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/addBYOCNumber") | `phone:write:byo_carrier_number:master` |
| [Delete unassigned phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deleteUnassignedPhoneNumbers") | `phone:delete:number:admin` |
| [Delete unassigned phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUnassignedPhoneNumbers") | `phone:delete:number:master` |
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ "operation/UnassignPhoneNumber") | `phone:delete:user_number`, `phone:delete:user_number:admin` |
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/UnassignPhoneNumber") | `phone:delete:user_number:master` |
| [Get a phone number](https://developers.zoom.us/docs/api/phone/ "operation/getPhoneNumberDetails") | `phone:read:numbers:admin` |
| [Get a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPhoneNumberDetails") | `phone:read:numbers:master` |
| [List phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listAccountPhoneNumbers") | `phone:read:list_numbers:admin` |
| [List phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listAccountPhoneNumbers") | `phone:read:list_numbers:master` |

### Phone Plans

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List plan information](https://developers.zoom.us/docs/api/phone/ "operation/listPhonePlans") | `phone:read:list_calling_plans:admin` |
| [List plan information](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhonePlans") | `phone:read:list_calling_plans:master` |
| [List calling plans](https://developers.zoom.us/docs/api/phone/ "operation/listCallingPlans") | `phone:read:list_calling_plans:admin` |
| [List calling plans](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCallingPlans") | `phone:read:list_calling_plans:master` |

### Phone Roles

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update a phone role](https://developers.zoom.us/docs/api/phone/ "operation/UpdatePhoneRole") | `phone:update:role:admin` |
| [Update a phone role](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdatePhoneRole") | `phone:update:role:master` |
| [List phone roles](https://developers.zoom.us/docs/api/phone/ "operation/ListPhoneRoles") | `phone:read:list_roles:admin` |
| [List phone roles](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListPhoneRoles") | `phone:read:list_roles:master` |
| [Add members to roles](https://developers.zoom.us/docs/api/phone/ "operation/AddRoleMembers") | `phone:write:role_member:admin` |
| [Add members to roles](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddRoleMembers") | `phone:write:role_member:master` |
| [Add phone role targets](https://developers.zoom.us/docs/api/phone/ "operation/AddPhoneRoleTargets") | `phone:write:role:admin` |
| [Add phone role targets](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddPhoneRoleTargets") | `phone:write:role:master` |
| [Delete phone role targets](https://developers.zoom.us/docs/api/phone/ "operation/DeletePhoneRoleTargets") | `phone:delete:role:admin` |
| [Delete phone role targets](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeletePhoneRoleTargets") | `phone:delete:role:master` |
| [List phone role targets](https://developers.zoom.us/docs/api/phone/ "operation/ListPhoneRoleTargets") | `phone:read:list_roles:admin` |
| [List phone role targets](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListPhoneRoleTargets") | `phone:read:list_roles:master` |
| [Delete a phone role](https://developers.zoom.us/docs/api/phone/ "operation/DeletePhoneRole") | `phone:delete:role:admin` |
| [Delete a phone role](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeletePhoneRole") | `phone:delete:role:master` |
| [Duplicate a phone role](https://developers.zoom.us/docs/api/phone/ "operation/DuplicatePhoneRole") | `phone:write:role:admin` |
| [Duplicate a phone role](https://developers.zoom.us/docs/api/phone/ma/ "operation/DuplicatePhoneRole") | `phone:write:role:master` |
| [Delete members in a role](https://developers.zoom.us/docs/api/phone/ "operation/DelRoleMembers") | `phone:delete:role_member:admin` |
| [Delete members in a role](https://developers.zoom.us/docs/api/phone/ma/ "operation/DelRoleMembers") | `phone:delete:role_member:master` |
| [List members in a role](https://developers.zoom.us/docs/api/phone/ "operation/ListRoleMembers") | `phone:read:role_member:admin` |
| [List members in a role](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListRoleMembers") | `phone:read:role_member:master` |
| [Get role information](https://developers.zoom.us/docs/api/phone/ "operation/getRoleInformation") | `phone:read:role:admin` |
| [Get role information](https://developers.zoom.us/docs/api/phone/ma/ "operation/getRoleInformation") | `phone:read:role:master` |

### Private Directory

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Remove a member from a private directory](https://developers.zoom.us/docs/api/phone/ "operation/removeAMemberFromAPrivateDirectory") | `phone:delete:private_directory_member:admin` |
| [Remove a member from a private directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeAMemberFromAPrivateDirectory") | `phone:delete:private_directory_member:master` |
| [Add members to a private directory](https://developers.zoom.us/docs/api/phone/ "operation/addMembersToAPrivateDirectory") | `phone:write:private_directory_member:admin` |
| [Add members to a private directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/addMembersToAPrivateDirectory") | `phone:write:private_directory_member:master` |
| [Update a private directory member](https://developers.zoom.us/docs/api/phone/ "operation/updateAPrivateDirectoryMember") | `phone:update:private_directory_member:admin` |
| [Update a private directory member](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAPrivateDirectoryMember") | `phone:update:private_directory_member:master` |
| [List private directory members](https://developers.zoom.us/docs/api/phone/ "operation/listPrivateDirectoryMembers") | `phone:read:list_private_directory_members:admin` |
| [List private directory members](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPrivateDirectoryMembers") | `phone:read:list_private_directory_members:master` |

### Provider Exchange

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List carrier peering phone numbers.](https://developers.zoom.us/docs/api/phone/ "operation/listCarrierPeeringPhoneNumbers") | `phone:read:list_peering_numbers:admin` |
| [List carrier peering phone numbers.](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCarrierPeeringPhoneNumbers") | `phone:read:list_peering_numbers:master` |
| [Update peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/updatePeeringPhoneNumbers") | `phone:update:peering_number:admin` |
| [Update peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/updatePeeringPhoneNumbers") | `phone:update:peering_number:master` |
| [Add peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/addPeeringPhoneNumbers") | `phone:write:peering_number:admin` |
| [Add peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/addPeeringPhoneNumbers") | `phone:write:peering_number:master` |
| [List peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listPeeringPhoneNumbers") | `phone:read:list_peering_numbers:admin` |
| [List peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPeeringPhoneNumbers") | `phone:read:list_peering_numbers:master` |
| [Remove peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deletePeeringPhoneNumbers") | `phone:delete:peering_number:admin` |
| [Remove peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deletePeeringPhoneNumbers") | `phone:delete:peering_number:master` |

### Provision Templates

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List provision templates](https://developers.zoom.us/docs/api/phone/ "operation/listAccountProvisionTemplate") | `phone:read:list_provision_templates:admin` |
| [List provision templates](https://developers.zoom.us/docs/api/phone/ma/ "operation/listAccountProvisionTemplate") | `phone:read:list_provision_templates:master` |
| [Delete a provision template](https://developers.zoom.us/docs/api/phone/ "operation/deleteProvisionTemplate") | `phone:delete:provision_template:admin` |
| [Delete a provision template](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteProvisionTemplate") | `phone:delete:provision_template:master` |
| [Update a provision template](https://developers.zoom.us/docs/api/phone/ "operation/updateProvisionTemplate") | `phone:update:provision_template:admin` |
| [Update a provision template](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateProvisionTemplate") | `phone:update:provision_template:master` |
| [Get a provision template](https://developers.zoom.us/docs/api/phone/ "operation/GetProvisionTemplate") | `phone:read:provision_template:admin` |
| [Get a provision template](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetProvisionTemplate") | `phone:read:provision_template:master` |
| [Add a provision template](https://developers.zoom.us/docs/api/phone/ "operation/addProvisionTemplate") | `phone:write:provision_template:admin` |
| [Add a provision template](https://developers.zoom.us/docs/api/phone/ma/ "operation/addProvisionTemplate") | `phone:write:provision_template:master` |

### Recordings

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update Auto Delete Field](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAutoDeleteField") | `phone:update:call_recording`, `phone:update:call_recording:admin` |
| [Update Auto Delete Field](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAutoDeleteField") | `phone:update:call_recording:master` |
| [Update Recording Status](https://developers.zoom.us/docs/api/phone/ "operation/UpdateRecordingStatus") | `phone:update:call_recording`, `phone:update:call_recording:admin` |
| [Update Recording Status](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateRecordingStatus") | `phone:update:call_recording:master` |
| [Delete a call recording](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallRecording") | `phone:delete:call_recording`, `phone:delete:call_recording:admin` |
| [Delete a call recording](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCallRecording") | `phone:delete:call_recording:master` |
| [Get recording by call ID](https://developers.zoom.us/docs/api/phone/ "operation/getPhoneRecordingsByCallIdOrCallLogId") | `phone:read:call_recording`, `phone:read:call_recording:admin` |
| [Get recording by call ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPhoneRecordingsByCallIdOrCallLogId") | `phone:read:call_recording:master` |
| [Get user's recordings](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserRecordings") | `phone:read:list_recordings`, `phone:read:list_recordings:admin` |
| [Get user's recordings](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserRecordings") | `phone:read:list_recordings:master` |
| [Download a phone recording transcript](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingTranscript") | `phone:read:recording_transcript`, `phone:read:recording_transcript:admin` |
| [Download a phone recording transcript](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneDownloadRecordingTranscript") | `phone:read:recording_transcript:master` |
| [Download a phone recording](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingFile") | `phone:read:call_recording`, `phone:read:call_recording:admin` |
| [Download a phone recording](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneDownloadRecordingFile") | `phone:read:call_recording:master` |
| [Get call recordings](https://developers.zoom.us/docs/api/phone/ "operation/getPhoneRecordings") | `phone:read:list_call_recordings:admin` |
| [Get call recordings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPhoneRecordings") | `phone:read:list_call_recordings:master` |

### Reports

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get SMS/MMS charges usage report](https://developers.zoom.us/docs/api/phone/ "operation/GetSMSChargesUsageReport") | `phone:read:sms_charges:admin` |
| [Get SMS/MMS charges usage report](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetSMSChargesUsageReport") | `phone:read:sms_charges:master` |
| [Get fax charges usage report](https://developers.zoom.us/docs/api/phone/ "operation/Getfaxchargesusagereport") | `phone:read:fax_charges:admin` |
| [Get fax charges usage report](https://developers.zoom.us/docs/api/phone/ma/ "operation/Getfaxchargesusagereport") | `phone:read:fax_charges:master` |
| [Get operation logs report](https://developers.zoom.us/docs/api/phone/ "operation/getPSOperationLogs") | `phone:read:operation_logs:admin` |
| [Get operation logs report](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPSOperationLogs") | `phone:read:operation_logs:master` |
| [Get call charges usage report](https://developers.zoom.us/docs/api/phone/ "operation/GetCallChargesUsageReport") | `phone:read:call_charges:admin` |
| [Get call charges usage report](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetCallChargesUsageReport") | `phone:read:call_charges:master` |

### Routing Rules

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update directory backup routing rule](https://developers.zoom.us/docs/api/phone/ "operation/updateRoutingRule") | `phone:update:routing_rule:admin` |
| [Update directory backup routing rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateRoutingRule") | `phone:update:routing_rule:master` |
| [List directory backup routing rules](https://developers.zoom.us/docs/api/phone/ "operation/listRoutingRule") | `phone:read:list_routing_rules:admin` |
| [List directory backup routing rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listRoutingRule") | `phone:read:list_routing_rules:master` |
| [Add directory backup routing rule](https://developers.zoom.us/docs/api/phone/ "operation/addRoutingRule") | `phone:write:routing_rule:admin` |
| [Add directory backup routing rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/addRoutingRule") | `phone:write:routing_rule:master` |
| [Get directory backup routing rule](https://developers.zoom.us/docs/api/phone/ "operation/getRoutingRule") | `phone:read:routing_rule:admin` |
| [Get directory backup routing rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/getRoutingRule") | `phone:read:routing_rule:master` |
| [Delete directory backup routing rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteRoutingRule") | `phone:delete:routing_rule:admin` |
| [Delete directory backup routing rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteRoutingRule") | `phone:delete:routing_rule:master` |

### SMS

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List user's SMS sessions in descending order](https://developers.zoom.us/docs/api/phone/ "operation/GetSmsSessions") | `phone:read:sms_session`, `phone:read:sms_session:admin` |
| [List user's SMS sessions in descending order](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetSmsSessions") | `phone:read:sms_session:master` |
| [Sync SMS by session ID](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionSync") | `phone:read:sms_session`, `phone:read:sms_session:admin` |
| [Sync SMS by session ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/smsSessionSync") | `phone:read:sms_session:master` |
| [Get SMS by message ID](https://developers.zoom.us/docs/api/phone/ "operation/smsByMessageId") | `phone:read:sms_message`, `phone:read:sms_message:admin` |
| [Get SMS by message ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/smsByMessageId") | `phone:read:sms_message:master` |
| [Get user's SMS sessions](https://developers.zoom.us/docs/api/phone/ "operation/userSmsSession") | `phone:read:list_sms_sessions`, `phone:read:list_sms_sessions:admin` |
| [Get user's SMS sessions](https://developers.zoom.us/docs/api/phone/ma/ "operation/userSmsSession") | `phone:read:list_sms_sessions:master` |
| [Get SMS session details](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionDetails") | `phone:read:sms_session`, `phone:read:sms_session:admin` |
| [Get SMS session details](https://developers.zoom.us/docs/api/phone/ma/ "operation/smsSessionDetails") | `phone:read:sms_session:master` |
| [Post SMS message](https://developers.zoom.us/docs/api/phone/ "operation/postSmsMessage") | `phone:read:sms_message`, `phone:read:sms_message:admin` |
| [Get account's SMS sessions](https://developers.zoom.us/docs/api/phone/ "operation/accountSmsSession") | `phone:read:list_sms_sessions`, `phone:read:list_sms_sessions:admin` |
| [Get account's SMS sessions](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountSmsSession") | `phone:read:list_sms_sessions:master` |

### SMS Campaign

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ "operation/unassignCampaignPhoneNumber") | `phone:delete:sms_campaign_number:admin` |
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignCampaignPhoneNumber") | `phone:delete:sms_campaign_number:master` |
| [List user's opt statuses of phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/getUserNumberCampaignOptStatus") | `phone:read:sms_campaign_number_opt_status`, `phone:read:sms_campaign_number_opt_status:admin` |
| [List user's opt statuses of phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/getUserNumberCampaignOptStatus") | `phone:read:sms_campaign_number_opt_status:master` |
| [List opt statuses of phone numbers assigned to SMS campaign](https://developers.zoom.us/docs/api/phone/ "operation/getNumberCampaignOptStatus") | `phone:read:sms_campaign_number_opt_status:admin` |
| [List opt statuses of phone numbers assigned to SMS campaign](https://developers.zoom.us/docs/api/phone/ma/ "operation/getNumberCampaignOptStatus") | `phone:read:sms_campaign_number_opt_status:master` |
| [Assign a phone number to SMS campaign](https://developers.zoom.us/docs/api/phone/ "operation/assignCampaignPhoneNumbers") | `phone:write:sms_campaign_number:admin` |
| [Assign a phone number to SMS campaign](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignCampaignPhoneNumbers") | `phone:write:sms_campaign_number:master` |
| [List SMS campaigns](https://developers.zoom.us/docs/api/phone/ "operation/listAccountSMSCampaigns") | `phone:read:list_sms_campaigns:admin` |
| [List SMS campaigns](https://developers.zoom.us/docs/api/phone/ma/ "operation/listAccountSMSCampaigns") | `phone:read:list_sms_campaigns:master` |
| [Update opt statuses of phone numbers assigned to SMS campaign](https://developers.zoom.us/docs/api/phone/ "operation/updateNumberCampaignOptStatus") | `phone:update:sms_campaign_number_opt_status:admin` |
| [Update opt statuses of phone numbers assigned to SMS campaign](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateNumberCampaignOptStatus") | `phone:update:sms_campaign_number_opt_status:master` |
| [Get an SMS campaign](https://developers.zoom.us/docs/api/phone/ "operation/GetSMSCampaign") | `phone:read:sms_campaign:admin` |
| [Get an SMS campaign](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetSMSCampaign") | `phone:read:sms_campaign:master` |

### SMS Consent

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List opt statuses of phone numbers assigned to SMS consent](https://developers.zoom.us/docs/api/phone/ "operation/getNumberConsentOptStatus") | `phone:read:sms_consent_number_opt_status:admin` |
| [List opt statuses of phone numbers assigned to SMS consent](https://developers.zoom.us/docs/api/phone/ma/ "operation/getNumberConsentOptStatus") | `phone:read:sms_consent_number_opt_status:master` |

### Setting Templates

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add a setting template](https://developers.zoom.us/docs/api/phone/ "operation/addSettingTemplate") | `phone:write:setting_template:admin` |
| [Add a setting template](https://developers.zoom.us/docs/api/phone/ma/ "operation/addSettingTemplate") | `phone:write:setting_template:master` |
| [Get setting template details](https://developers.zoom.us/docs/api/phone/ "operation/getSettingTemplate") | `phone:read:setting_template:admin` |
| [Get setting template details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getSettingTemplate") | `phone:read:setting_template:master` |
| [Update a setting template](https://developers.zoom.us/docs/api/phone/ "operation/updateSettingTemplate") | `phone:update:setting_template:admin` |
| [Update a setting template](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSettingTemplate") | `phone:update:setting_template:master` |
| [List setting templates](https://developers.zoom.us/docs/api/phone/ "operation/listSettingTemplates") | `phone:read:list_setting_templates:admin` |
| [List setting templates](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSettingTemplates") | `phone:read:list_setting_templates:master` |

### Settings

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List ported numbers](https://developers.zoom.us/docs/api/phone/ "operation/listPortedNumbers") | `phone:read:list_ported_numbers:admin` |
| [List ported numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPortedNumbers") | `phone:read:list_ported_numbers:master` |
| [Update account policy](https://developers.zoom.us/docs/api/phone/ "operation/updateAccountPolicy") | `phone:update:policy:admin` |
| [Update account policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAccountPolicy") | `phone:update:policy:master` |
| [List SIP groups](https://developers.zoom.us/docs/api/phone/ "operation/listSipGroups") | `phone:read:list_sip_groups:admin` |
| [List SIP groups](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSipGroups") | `phone:read:list_sip_groups:master` |
| [Get ported numbers details](https://developers.zoom.us/docs/api/phone/ "operation/getPortedNumbersDetails") | `phone:read:ported_number:admin` |
| [Get ported numbers details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPortedNumbersDetails") | `phone:read:ported_number:master` |
| [List BYOC SIP trunks](https://developers.zoom.us/docs/api/phone/ "operation/listBYOCSIPTrunk") | `phone:read:list_sip_trunks:admin` |
| [List BYOC SIP trunks](https://developers.zoom.us/docs/api/phone/ma/ "operation/listBYOCSIPTrunk") | `phone:read:list_sip_trunks:master` |
| [Update phone account settings](https://developers.zoom.us/docs/api/phone/ "operation/updatePhoneSettings") | `phone:update:settings:admin` |
| [Update phone account settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/updatePhoneSettings") | `phone:update:settings:master` |
| [Get account policy details](https://developers.zoom.us/docs/api/phone/ "operation/GetAccountPolicyDetails") | `phone:read:policy:admin` |
| [Get account policy details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAccountPolicyDetails") | `phone:read:policy:master` |
| [Get phone account settings](https://developers.zoom.us/docs/api/phone/ "operation/phoneSetting") | `phone:read:settings:admin` |
| [Get phone account settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneSetting") | `phone:read:settings:master` |

### Shared Line Appearance

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List shared line appearances](https://developers.zoom.us/docs/api/phone/ "operation/listSharedLineAppearances") | `phone:read:list_shared_line_appearances:admin` |
| [List shared line appearances](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSharedLineAppearances") | `phone:read:list_shared_line_appearances:master` |

### Shared Line Group

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Unassign a member from a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/deleteAMemberSLG") | `phone:delete:shared_line_member:admin` |
| [Unassign a member from a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteAMemberSLG") | `phone:delete:shared_line_member:master` |
| [Assign phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumbersSLG") | `phone:write:shared_line_group_number:admin` |
| [Assign phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneNumbersSLG") | `phone:write:shared_line_group_number:master` |
| [Unassign members from a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/deleteMembersOfSLG") | `phone:delete:shared_line_member:admin` |
| [Unassign members from a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteMembersOfSLG") | `phone:delete:shared_line_member:master` |
| [Unassign all phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deletePhoneNumbersSLG") | `phone:delete:shared_line_group_number:admin` |
| [Unassign all phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deletePhoneNumbersSLG") | `phone:delete:shared_line_group_number:master` |
| [Add a policy setting to a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/addSLGPolicySubSetting") | `phone:write:shared_line_group_policy:admin` |
| [Add a policy setting to a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/addSLGPolicySubSetting") | `phone:write:shared_line_group_policy:master` |
| [Add members to a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/addMembersToSharedLineGroup") | `phone:write:shared_line_member:admin` |
| [Add members to a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/addMembersToSharedLineGroup") | `phone:write:shared_line_member:master` |
| [Update a shared line group policy](https://developers.zoom.us/docs/api/phone/ "operation/updateSharedLineGroupPolicy") | `phone:update:shared_line_group_policy:admin` |
| [Update a shared line group policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSharedLineGroupPolicy") | `phone:update:shared_line_group_policy:master` |
| [Update an SLG policy setting](https://developers.zoom.us/docs/api/phone/ "operation/updateSLGPolicySubSetting") | `phone:update:shared_line_group_policy:admin` |
| [Update an SLG policy setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSLGPolicySubSetting") | `phone:update:shared_line_group_policy:master` |
| [Update a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/updateASharedLineGroup") | `phone:update:shared_line_group:admin` |
| [Update a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateASharedLineGroup") | `phone:update:shared_line_group:master` |
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ "operation/deleteAPhoneNumberSLG") | `phone:delete:shared_line_group_number:admin` |
| [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteAPhoneNumberSLG") | `phone:delete:shared_line_group_number:master` |
| [Get a shared line group policy](https://developers.zoom.us/docs/api/phone/ "operation/getSharedLineGroupPolicy") | `phone:read:shared_line_group_policy:admin` |
| [Get a shared line group policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/getSharedLineGroupPolicy") | `phone:read:shared_line_group_policy:master` |
| [Get a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/getASharedLineGroup") | `phone:read:shared_line_group:admin` |
| [Get a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/getASharedLineGroup") | `phone:read:shared_line_group:master` |
| [The list of shared line groups](https://developers.zoom.us/docs/api/phone/ "operation/listSharedLineGroups") | `phone:read:list_shared_line_groups:admin` |
| [The list of shared line groups](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSharedLineGroups") | `phone:read:list_shared_line_groups:master` |
| [Delete a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/deleteASharedLineGroup") | `phone:delete:shared_line_group:admin` |
| [Delete a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteASharedLineGroup") | `phone:delete:shared_line_group:master` |
| [Delete an SLG policy setting](https://developers.zoom.us/docs/api/phone/ "operation/removeSLGPolicySubSetting") | `phone:delete:shared_line_group_policy:admin` |
| [Delete an SLG policy setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeSLGPolicySubSetting") | `phone:delete:shared_line_group_policy:master` |
| [Create a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/createASharedLineGroup") | `phone:write:shared_line_group:admin` |
| [Create a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/createASharedLineGroup") | `phone:write:shared_line_group:master` |

### Sites

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a phone site setting](https://developers.zoom.us/docs/api/phone/ "operation/getSiteSettingForType") | `phone:read:site_setting:admin` |
| [Get a phone site setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/getSiteSettingForType") | `phone:read:site_setting:master` |
| [Add a site setting](https://developers.zoom.us/docs/api/phone/ "operation/addSiteSetting") | `phone:write:site_setting:admin` |
| [Add a site setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/addSiteSetting") | `phone:write:site_setting:master` |
| [Update the site setting](https://developers.zoom.us/docs/api/phone/ "operation/updateSiteSetting") | `phone:update:site_setting:admin` |
| [Update the site setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSiteSetting") | `phone:update:site_setting:master` |
| [Delete a phone site](https://developers.zoom.us/docs/api/phone/ "operation/deletePhoneSite") | `phone:delete:site:admin` |
| [Delete a phone site](https://developers.zoom.us/docs/api/phone/ma/ "operation/deletePhoneSite") | `phone:delete:site:master` |
| [Create a phone site](https://developers.zoom.us/docs/api/phone/ "operation/createPhoneSite") | `phone:write:site:admin` |
| [Create a phone site](https://developers.zoom.us/docs/api/phone/ma/ "operation/createPhoneSite") | `phone:write:site:master` |
| [Add customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/addSiteOutboundCallerNumbers") | `phone:write:site_customized_number:admin` |
| [Add customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/addSiteOutboundCallerNumbers") | `phone:write:site_customized_number:master` |
| [Remove customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deleteSiteOutboundCallerNumbers") | `phone:delete:site_customized_number:admin` |
| [Remove customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteSiteOutboundCallerNumbers") | `phone:delete:site_customized_number:master` |
| [Get phone site details](https://developers.zoom.us/docs/api/phone/ "operation/getASite") | `phone:read:site:admin` |
| [Get phone site details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getASite") | `phone:read:site:master` |
| [Delete a site setting](https://developers.zoom.us/docs/api/phone/ "operation/deleteSiteSetting") | `phone:delete:site_setting:admin` |
| [Delete a site setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteSiteSetting") | `phone:delete:site_setting:master` |
| [Update phone site details](https://developers.zoom.us/docs/api/phone/ "operation/updateSiteDetails") | `phone:update:site:admin` |
| [Update phone site details](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSiteDetails") | `phone:update:site:master` |
| [List customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listSiteCustomizeOutboundCallerNumbers") | `phone:read:list_site_customized_number:admin` |
| [List customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSiteCustomizeOutboundCallerNumbers") | `phone:read:list_site_customized_number:master` |
| [List phone sites](https://developers.zoom.us/docs/api/phone/ "operation/listPhoneSites") | `phone:read:list_sites:admin` |
| [List phone sites](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhoneSites") | `phone:read:list_sites:master` |

### Users

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Unassign user's calling plan](https://developers.zoom.us/docs/api/phone/ "operation/unassignCallingPlan") | `phone:delete:users_calling_plan`, `phone:delete:users_calling_plan:admin` |
| [Unassign user's calling plan](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignCallingPlan") | `phone:delete:users_calling_plan:master` |
| [Get a user's profile](https://developers.zoom.us/docs/api/phone/ "operation/phoneUser") | `phone:read:user`, `phone:read:user:admin` |
| [Get a user's profile](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUser") | `phone:read:user:master` |
| [List phone users](https://developers.zoom.us/docs/api/phone/ "operation/listPhoneUsers") | `phone:read:list_users:admin` |
| [List phone users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhoneUsers") | `phone:read:list_users:master` |
| [Update user's calling plan](https://developers.zoom.us/docs/api/phone/ "operation/updateCallingPlan") | `phone:update:calling_plan`, `phone:update:calling_plan:admin` |
| [Update user's calling plan](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateCallingPlan") | `phone:update:calling_plan:master` |
| [Update multiple users' properties in batch](https://developers.zoom.us/docs/api/phone/ "operation/updateUsersPropertiesInBatch") | `phone:update:batch_users:admin` |
| [Update multiple users' properties in batch](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUsersPropertiesInBatch") | `phone:update:batch_users:master` |
| [Assign calling plan to a user](https://developers.zoom.us/docs/api/phone/ "operation/assignCallingPlan") | `phone:write:calling_plan`, `phone:write:calling_plan:admin` |
| [Assign calling plan to a user](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignCallingPlan") | `phone:write:calling_plan:master` |
| [Get user policy details](https://developers.zoom.us/docs/api/phone/ "operation/GetUserPolicyDetails") | `phone:read:user_policy:admin` |
| [Get user policy details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetUserPolicyDetails") | `phone:read:user_policy:master` |
| [List users' phone numbers for a customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/listUserCustomizeOutboundCallerNumbers") | `phone:read:list_user_customized_number`, `phone:read:list_user_customized_number:admin` |
| [List users' phone numbers for a customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserCustomizeOutboundCallerNumbers") | `phone:read:list_user_customized_number:master` |
| [Get a user's profile settings](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserSettings") | `phone:read:user_setting:admin`, `phone:read:user_setting` |
| [Get a user's profile settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserSettings") | `phone:read:user_setting:master` |
| [Update user policy](https://developers.zoom.us/docs/api/phone/ "operation/updateUserPolicy") | `phone:update:user_policy:admin` |
| [Update user policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUserPolicy") | `phone:update:user_policy:master` |
| [Remove users' customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserOutboundCallerNumbers") | `phone:delete:user_customized_number`, `phone:delete:user_customized_number:admin` |
| [Remove users' customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUserOutboundCallerNumbers") | `phone:delete:user_customized_number:master` |
| [Update a user's profile settings](https://developers.zoom.us/docs/api/phone/ "operation/updateUserSettings") | `phone:update:user_setting`, `phone:update:user_setting:admin` |
| [Update a user's profile settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUserSettings") | `phone:update:user_setting:master` |
| [Add a user's shared access setting](https://developers.zoom.us/docs/api/phone/ "operation/addUserSetting") | `phone:write:shared_setting`, `phone:write:shared_setting:admin` |
| [Add a user's shared access setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/addUserSetting") | `phone:write:shared_setting:master` |
| [Batch add users](https://developers.zoom.us/docs/api/phone/ "operation/batchAddUsers") | `phone:write:batch_users:admin` |
| [Batch add users](https://developers.zoom.us/docs/api/phone/ma/ "operation/batchAddUsers") | `phone:write:batch_users:master` |
| [Update a user's shared access setting](https://developers.zoom.us/docs/api/phone/ "operation/updateUserSetting") | `phone:update:shared_setting`, `phone:update:shared_setting:admin` |
| [Update a user's shared access setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUserSetting") | `phone:update:shared_setting:master` |
| [Delete a user's shared access setting](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserSetting") | `phone:delete:shared_setting`, `phone:delete:shared_setting:admin` |
| [Delete a user's shared access setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUserSetting") | `phone:delete:shared_setting:master` |
| [Update a user's profile](https://developers.zoom.us/docs/api/phone/ "operation/updateUserProfile") | `phone:update:user`, `phone:update:user:admin` |
| [Update a user's profile](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUserProfile") | `phone:update:user:master` |
| [Add phone numbers for users' customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/addUserOutboundCallerNumbers") | `phone:write:user_customized_number`, `phone:write:user_customized_number:admin` |
| [Add phone numbers for users' customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/addUserOutboundCallerNumbers") | `phone:write:user_customized_number:master` |

### Voicemails

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get user's voicemails](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserVoiceMails") | `phone:read:list_voicemails`, `phone:read:list_voicemails:admin` |
| [Get user's voicemails](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserVoiceMails") | `phone:read:list_voicemails:master` |
| [Update Voicemail Read Status](https://developers.zoom.us/docs/api/phone/ "operation/updateVoicemailReadStatus") | `phone:update:voicemail`, `phone:update:voicemail:admin` |
| [Update Voicemail Read Status](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateVoicemailReadStatus") | `phone:update:voicemail:master` |
| [Get account voicemails](https://developers.zoom.us/docs/api/phone/ "operation/accountVoiceMails") | `phone:read:list_voicemails:admin` |
| [Get account voicemails](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountVoiceMails") | `phone:read:list_voicemails:master` |
| [Get user voicemail details from a call log](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetailsByCallIdOrCallLogId") | `phone:read:voicemail`, `phone:read:voicemail:admin` |
| [Get user voicemail details from a call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/getVoicemailDetailsByCallIdOrCallLogId") | `phone:read:voicemail:master` |
| [Get voicemail details](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetails") | `phone:read:voicemail`, `phone:read:voicemail:admin` |
| [Get voicemail details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getVoicemailDetails") | `phone:read:voicemail:master` |
| [Download a phone voicemail](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadVoicemailFile") | `phone:read:voicemail:admin`, `phone:read:voicemail` |
| [Download a phone voicemail](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneDownloadVoicemailFile") | `phone:read:voicemail:master` |
| [Delete a voicemail](https://developers.zoom.us/docs/api/phone/ "operation/deleteVoicemail") | `phone:delete:voicemail`, `phone:delete:voicemail:admin` |
| [Delete a voicemail](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteVoicemail") | `phone:delete:voicemail:master` |

### Zoom Rooms

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Remove a phone number from a Zoom Room](https://developers.zoom.us/docs/api/phone/ "operation/UnassignPhoneNumberFromZoomRoom") | `phone:delete:room_phone_number:admin` |
| [Remove a phone number from a Zoom Room](https://developers.zoom.us/docs/api/phone/ma/ "operation/UnassignPhoneNumberFromZoomRoom") | `phone:delete:room_phone_number:master` |
| [Assign calling plans to a Zoom Room](https://developers.zoom.us/docs/api/phone/ "operation/assignCallingPlanToRoom") | `phone:write:room_calling_plan:admin` |
| [Assign calling plans to a Zoom Room](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignCallingPlanToRoom") | `phone:write:room_calling_plan:master` |
| [Add a Zoom Room to a Zoom Phone](https://developers.zoom.us/docs/api/phone/ "operation/addZoomRoom") | `phone:write:room:admin` |
| [Add a Zoom Room to a Zoom Phone](https://developers.zoom.us/docs/api/phone/ma/ "operation/addZoomRoom") | `phone:write:room:master` |
| [Update a Zoom Room under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ "operation/updateZoomRoom") | `phone:update:room:admin` |
| [Update a Zoom Room under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateZoomRoom") | `phone:update:room:master` |
| [Assign phone numbers to a Zoom Room](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumberToZoomRoom") | `phone:write:room_phone_number:admin` |
| [Assign phone numbers to a Zoom Room](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneNumberToZoomRoom") | `phone:write:room_phone_number:master` |
| [Remove a calling plan from a Zoom Room](https://developers.zoom.us/docs/api/phone/ "operation/unassignCallingPlanFromRoom") | `phone:delete:room_calling_plan:admin` |
| [Remove a calling plan from a Zoom Room](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignCallingPlanFromRoom") | `phone:delete:room_calling_plan:master` |
| [List Zoom Rooms without Zoom Phone assignment](https://developers.zoom.us/docs/api/phone/ "operation/listUnassignedZoomRooms") | `phone:read:list_rooms:admin` |
| [List Zoom Rooms without Zoom Phone assignment](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUnassignedZoomRooms") | `phone:read:list_rooms:master` |
| [Remove a Zoom Room from a ZP account](https://developers.zoom.us/docs/api/phone/ "operation/RemoveZoomRoom") | `phone:delete:room:admin` |
| [Remove a Zoom Room from a ZP account](https://developers.zoom.us/docs/api/phone/ma/ "operation/RemoveZoomRoom") | `phone:delete:room:master` |
| [Get a Zoom Room under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ "operation/getZoomRoom") | `phone:read:room:admin` |
| [Get a Zoom Room under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ma/ "operation/getZoomRoom") | `phone:read:room:master` |
| [List Zoom Rooms under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ "operation/listZoomRooms") | `phone:read:list_rooms:admin` |
| [List Zoom Rooms under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ma/ "operation/listZoomRooms") | `phone:read:list_rooms:master` |

## Zoom Revenue Accelerator


### Accounts

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get indicators settings [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/accountSettingsIndicatorsDeprecated") | `zra:read:indicator`, `zra:read:indicator:admin` |
| [Get indicators settings](https://developers.zoom.us/docs/api/iq/ "operation/accountIndicatorsSettings") | `zra:read:indicator`, `zra:read:indicator:admin` |

### Conversations

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Upload iq multipart file.](https://developers.zoom.us/docs/api/iq/ "operation/UploadZraMultipartFile.") | `zra:write:file`, `zra:write:file:admin` |
| [Get conversation comments [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsDeprecated") | `zra:read:list_conversation_comments`, `zra:read:list_conversation_comments:admin` |
| [Delete conversation's comment [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationCommentDeprecated") | `zra:delete:conversation_comment`, `zra:delete:conversation_comment:admin` |
| [Add new comments to the conversation [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/addConversationCommentDeprecated") | `zra:write:conversation_comment`, `zra:write:conversation_comment:admin` |
| [Add new comments to the conversation](https://developers.zoom.us/docs/api/iq/ "operation/addConversationComments") | `zra:read:list_conversation_comments`, `zra:read:list_conversation_comments:admin` |
| [Get conversation content analysis [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisDeprecated") | `zra:read:conversation_analysis`, `zra:read:conversation_analysis:admin` |
| [Get a user's playlist [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getUserPlaylistDeprecated") | `zra:read:list_conversation_playlists` |
| [Get conversation comments](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsById") | `zra:read:list_conversation_comments`, `zra:read:list_conversation_comments:admin` |
| [List conversations [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listConversationsDeprecated") | `zra:read:list_conversations`, `zra:read:list_conversations:admin` |
| [Update conversation host id to new host id by conversation id [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/UpdateconversationhostidtonewhostidbyconversationidDeprecated") | `zra:update:conversation_host`, `zra:update:conversation_host:admin` |
| [Delete conversation by conversation ID [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationDeprecated") | `zra:delete:conversations`, `zra:delete:conversations:admin` |
| [Get conversation content analysis](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisById") | `zra:read:conversation_analysis`, `zra:read:conversation_analysis:admin` |
| [Update conversation host id to new host id by conversation id](https://developers.zoom.us/docs/api/iq/ "operation/UpdateConversationhostid2NewHostidByConversationId") | `zra:update:conversation_host`, `zra:update:conversation_host:admin` |
| [Add conversation by file id or download url.](https://developers.zoom.us/docs/api/iq/ "operation/AddConversationByFileIdOrDownloadUrl") | `zra:write:conversation`, `zra:write:conversation:admin` |
| [Delete conversation's comment](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationCommentById") | `zra:delete:conversation_comment`, `zra:delete:conversation_comment:admin` |
| [Upload iq multipart file. [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/UploadIqMultipartFileDeprecated") | `zra:write:file`, `zra:write:file:admin` |
| [Get conversation information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInfoDeprecated") | `zra:read:conversations:admin`, `zra:read:conversations` |
| [Add conversation by meeting record url or meeting UUID.](https://developers.zoom.us/docs/api/iq/ "operation/addConversationByRecord") | `zra:write:conversation`, `zra:write:conversation:admin` |
| [Upload IQ file](https://developers.zoom.us/docs/api/iq/ "operation/UploadZraFile") | `zra:write:file`, `zra:write:file:admin` |
| [Add conversation by file id or download url. [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/AddConversationByFileIdOrDownloadUrlDeprecated") | `zra:write:conversation`, `zra:write:conversation:admin` |
| [Edit conversation comment [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/editConversationCommentDeprecated") | `zra:update:conversation_comment`, `zra:update:conversation_comment:admin` |
| [Get conversation scorecards [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationScorecardsDeprecated") | `zra:read:conversation_scorecards`, `zra:read:conversation_scorecards:admin` |
| [Upload IQ file [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/UploadIQFileDeprecated") | `zra:write:file`, `zra:write:file:admin` |
| [Initiate and complete a multipart upload.](https://developers.zoom.us/docs/api/iq/ "operation/InitiateAndCompleteAMultipartUpload") | `zra:write:file`, `zra:write:file:admin` |
| [Get a user's playlist](https://developers.zoom.us/docs/api/iq/ "operation/getUserPlaylists") | `zra:read:list_conversation_playlists` |
| [List conversations](https://developers.zoom.us/docs/api/iq/ "operation/listAllConversations") | `zra:read:list_conversations`, `zra:read:list_conversations:admin` |
| [Get conversation interactions](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteraction") | `zra:read:conversation_participants`, `zra:read:conversation_participants:admin` |
| [Get conversation information](https://developers.zoom.us/docs/api/iq/ "operation/getConversationDetail") | `zra:read:conversations:admin`, `zra:read:conversations` |
| [Edit conversation comment](https://developers.zoom.us/docs/api/iq/ "operation/editConversationCommentById") | `zra:update:conversation_comment`, `zra:update:conversation_comment:admin` |
| [Delete conversation by conversation ID](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationById") | `zra:delete:conversations`, `zra:delete:conversations:admin` |
| [Get conversation scorecards](https://developers.zoom.us/docs/api/iq/ "operation/getConversationScorecardsById") | `zra:read:conversation_scorecards`, `zra:read:conversation_scorecards:admin` |
| [Get conversation interactions [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteractionsDeprecated") | `zra:read:conversation_participants`, `zra:read:conversation_participants:admin` |
| [Add conversation by meeting record url or meeting UUID. [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/addConversationDeprecated") | `zra:write:conversation`, `zra:write:conversation:admin` |

### Deals

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List deals](https://developers.zoom.us/docs/api/iq/ "operation/listAllDeals") | `zra:read:list_deals`, `zra:read:list_deals:admin` |
| [Delete activity from the deal](https://developers.zoom.us/docs/api/iq/ "operation/DeleteActivityFromDeal") | `zra:delete:deal_activity`, `zra:delete:deal_activity:admin` |
| [Get deal information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealInfoDeprecated") | `zra:read:deal`, `zra:read:deal:admin` |
| [Get deal activities](https://developers.zoom.us/docs/api/iq/ "operation/geAllActivitiesFromDeal") | `zra:read:list_deal_activities`, `zra:read:list_deal_activities:admin` |
| [Get deal activities [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealActivitiesDeprecated") | `zra:read:list_deal_activities`, `zra:read:list_deal_activities:admin` |
| [List deals [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listDealsDeprecated") | `zra:read:list_deals`, `zra:read:list_deals:admin` |
| [Delete activity from the deal [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/DeleteActivityFromTheDealDeprecated") | `zra:delete:deal_activity`, `zra:delete:deal_activity:admin` |
| [Get deal information](https://developers.zoom.us/docs/api/iq/ "operation/getDealDetail") | `zra:read:deal`, `zra:read:deal:admin` |

### ScheduleMeetings

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List scheduled meetings](https://developers.zoom.us/docs/api/iq/ "operation/Listallscheduledmeetings") | `zra:read:list_conversations`, `zra:read:list_conversations:admin` |

### Teams

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete Team](https://developers.zoom.us/docs/api/iq/ "operation/DeleteTeam") | `zra:delete:team:admin` |
| [Get Team Detail](https://developers.zoom.us/docs/api/iq/ "operation/GetTeamDetail") | `zra:read:team:admin` |
| [Assign Team Managers](https://developers.zoom.us/docs/api/iq/ "operation/AssignTeamManagers") | `zra:write:team_manages:admin` |
| [Assign Team Members](https://developers.zoom.us/docs/api/iq/ "operation/AssignTeamMembers") | `zra:write:team_members:admin` |
| [List Unassigned Team Users](https://developers.zoom.us/docs/api/iq/ "operation/ListUnassignedTeamUsers") | `zra:read:unassigned_team_users:admin` |
| [Move team to new parent](https://developers.zoom.us/docs/api/iq/ "operation/MoveTeam") | `zra:update:team:admin` |
| [Remove additional access from current team](https://developers.zoom.us/docs/api/iq/ "operation/DeleteSharedFromTeams") | `zra:delete:team:admin` |
| [Update Team name](https://developers.zoom.us/docs/api/iq/ "operation/UpdateTeam") | `zra:update:team:admin` |
| [Unassign Team Members](https://developers.zoom.us/docs/api/iq/ "operation/UnassignTeamMembers") | `zra:delete:team_members:admin` |
| [List Team Managers](https://developers.zoom.us/docs/api/iq/ "operation/ListTeamManagers") | `zra:read:team_managers:admin` |
| [Create Team](https://developers.zoom.us/docs/api/iq/ "operation/CreateTeam") | `zra:write:team:admin` |
| [Grant additional access to current team](https://developers.zoom.us/docs/api/iq/ "operation/AddSharedFromTeams") | `zra:write:team:admin` |
| [List Account Teams](https://developers.zoom.us/docs/api/iq/ "operation/ListTeams") | `zra:read:team_list:admin` |
| [Remove additional access from target teams](https://developers.zoom.us/docs/api/iq/ "operation/DeleteSharedToTeams") | `zra:delete:team:admin` |
| [Unassign Team Managers](https://developers.zoom.us/docs/api/iq/ "operation/UnassignTeamManagers") | `zra:delete:team_managers:admin` |
| [List Team Members](https://developers.zoom.us/docs/api/iq/ "operation/ListTeamMembers") | `zra:read:team_members:admin` |
| [Grant additional access to target teams](https://developers.zoom.us/docs/api/iq/ "operation/AddSharedToTeams") | `zra:write:team:admin` |

## Zoom Rooms


### Room Apps

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Config Zoom Room Controller Apps](https://developers.zoom.us/docs/api/rooms/ "operation/ConfigZoomRoomControllerApps") | `zoom_rooms:write:zoom_apps:admin` |

### Visitor Management

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a list of visitors by location](https://developers.zoom.us/docs/api/rooms/ "operation/invitationList") | `visitor_management:read:list_invitations`, `visitor_management:read:list_invitations:admin` |
| [Invitation details by invitationID](https://developers.zoom.us/docs/api/rooms/ "operation/getInvitation") | `visitor_management:read:invitation_details`, `visitor_management:read:invitation_details:admin` |
| [Update an invitation](https://developers.zoom.us/docs/api/rooms/ "operation/updateInvitation") | `visitor_management:update:invitation`, `visitor_management:update:invitation:admin` |
| [Send an invitation](https://developers.zoom.us/docs/api/rooms/ "operation/createInvitation") | `visitor_management:write:invitation`, `visitor_management:write:invitation:admin` |
| [Check in a visitor](https://developers.zoom.us/docs/api/rooms/ "operation/checkinVisitor") | `visitor_management:write:check_in`, `visitor_management:write:check_in:admin` |
| [Delete an Invitation](https://developers.zoom.us/docs/api/rooms/ "operation/deleteInvitation") | `visitor_management:delete:invitation`, `visitor_management:delete:invitation:admin` |

### Workspaces

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get a workspace's reservations](https://developers.zoom.us/docs/api/rooms/ "operation/listReservations") | `workspace:read:list_reservations`, `workspace:read:list_reservations:admin` |
| [Get a workspace](https://developers.zoom.us/docs/api/rooms/ "operation/getWorkspace") | `workspace:read:list_workspaces`, `workspace:read:list_workspaces:admin` |
| [Add or Update a Workspace floor map](https://developers.zoom.us/docs/api/rooms/ "operation/AddOrUpdateAWorkspaceFloorMap") | `workspace:write:location`, `workspace:write:location:admin` |
| [Update a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/updateReservation") | `workspace:update:reservation`, `workspace:update:reservation:admin` |
| [Edit a workspace asset](https://developers.zoom.us/docs/api/rooms/ "operation/PatchWorkspaceasset") | `workspace:update:asset:admin` |
| [Delete Workspace floor map](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteWorkspaceFloorMap") | `workspace:write:location`, `workspace:write:location:admin` |
| [List workspace reservation questionnaires](https://developers.zoom.us/docs/api/rooms/ "operation/Listworkspacereservationquestionnaires") | `workspace:read:reservation:admin`, `workspace:read:reservation:master` |
| [Create a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/createReservation") | `workspace:write:reservation`, `workspace:write:reservation:admin` |
| [List workspace additional information with time range](https://developers.zoom.us/docs/api/rooms/ "operation/Getaworkspaceadditionalenhancements") | `workspace:read:list_workspaces`, `workspace:read:list_workspaces:admin` |
| [Update workspace settings](https://developers.zoom.us/docs/api/rooms/ "operation/updateWorkspaceSettings") | `workspace:update:setting:admin`, `workspace:update:setting:master` |
| [Check in/out of a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/reservationEvent") | `workspace:write:events`, `workspace:write:events:admin` |
| [Get all workspace assets](https://developers.zoom.us/docs/api/rooms/ "operation/Getallworkspaceassets") | `workspace:read:asset:admin` |
| [Create a workspace asset](https://developers.zoom.us/docs/api/rooms/ "operation/AddaWorkspaceasset") | `workspace:write:asset:admin` |
| [Get a workspace reservation by reservationId](https://developers.zoom.us/docs/api/rooms/ "operation/GETGetaworkspacereservationbyreservationID") | `workspace:read:reservation`, `workspace:read:reservation:admin` |
| [List released workspaces by timeout](https://developers.zoom.us/docs/api/rooms/ "operation/getWorksapceReservationReleaseInof") | `zoom_rooms:read:list_release_infos:admin` |
| [Get Workspace Calendar Free/Busy Event](https://developers.zoom.us/docs/api/rooms/ "operation/GetWorkspaceCalendarFree/BusyEvent") | `workspace:read:workspace:admin` |
| [List workspaces](https://developers.zoom.us/docs/api/rooms/ "operation/listWorkspaces") | `workspace:read:list_workspaces`, `workspace:read:list_workspaces:admin` |
| [Create a workspace](https://developers.zoom.us/docs/api/rooms/ "operation/createWorkspace") | `workspace:write:workspace:admin` |
| [Delete a workspace](https://developers.zoom.us/docs/api/rooms/ "operation/deleteWorkspace") | `workspace:delete:workspace:admin` |
| [Update a workspace](https://developers.zoom.us/docs/api/rooms/ "operation/updateWorkspace") | `workspace:update:workspace:admin` |
| [Get a workspace QR code](https://developers.zoom.us/docs/api/rooms/ "operation/getWorkspaceQRCode") | `workspace:read:qr:admin` |
| [Delete a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/deleteReservation") | `workspace:delete:reservation`, `workspace:delete:reservation:admin` |
| [Get a location's hot desk usage](https://developers.zoom.us/docs/api/rooms/ "operation/getHotDeskUsage") | `workspace:read:usage`, `workspace:read:usage:admin` |
| [Get a user's workspace's reservations](https://developers.zoom.us/docs/api/rooms/ "operation/userListReservations") | `workspace:read:list_reservations:admin` |
| [Get a workspace asset](https://developers.zoom.us/docs/api/rooms/ "operation/get_workspace_asset") | `workspace:read:asset:admin` |
| [Set Workspace Calendar Free/Busy Event](https://developers.zoom.us/docs/api/rooms/ "operation/SetCalendarFree/BusyEvent") | `workspace:write:workspace:admin` |
| [Get a workspace location floor map](https://developers.zoom.us/docs/api/rooms/ "operation/Getlocationfloormap") | `workspace:read:location`, `workspace:read:location:admin` |
| [Delete a workspace asset](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteaWorkspaceasset") | `workspace:delete:asset:admin` |
| [Set a desk assignment](https://developers.zoom.us/docs/api/rooms/ "operation/setADeskAssignment") | `workspace:write:assignment:admin` |
| [Get a desk assignment](https://developers.zoom.us/docs/api/rooms/ "operation/Getadeskassignment") | `workspace:read:assignment`, `workspace:read:assignment:admin` |
| [Delete a desk assignment](https://developers.zoom.us/docs/api/rooms/ "operation/Deleteadeskassignment") | `workspace:delete:assignment:admin` |

### Zoom Rooms

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get device information](https://developers.zoom.us/docs/api/rooms/ "operation/getRoomDevices") | `zoom_rooms:read:device_profile:admin` |
| [Get Zoom Room settings](https://developers.zoom.us/docs/api/rooms/ "operation/getZRSettings") | `zoom_rooms:read:room_settings:admin` |
| [Get Zoom Room settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRSettings") | `zoom_rooms:read:room_settings:master` |
| [List Zoom Rooms](https://developers.zoom.us/docs/api/rooms/ "operation/listZoomRooms") | `zoom_rooms:read:list_rooms:admin` |
| [List Zoom Rooms](https://developers.zoom.us/docs/api/rooms/ma/ "operation/listZoomRooms") | `zoom_rooms:read:list_rooms:master` |
| [Delete a device profile](https://developers.zoom.us/docs/api/rooms/ "operation/deleteRoomProfile") | `zoom_rooms:delete:device_profile:admin` |
| [Delete a device profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/deleteRoomProfile") | `zoom_rooms:delete:device_profile:master` |
| [Use Zoom Room controls](https://developers.zoom.us/docs/api/rooms/ "operation/ZoomRoomsControls") | `zoom_rooms:update:room_control:admin` |
| [Use Zoom Room controls](https://developers.zoom.us/docs/api/rooms/ma/ "operation/ZoomRoomsControls") | `zoom_rooms:update:room_control:master` |
| [Create a device profile](https://developers.zoom.us/docs/api/rooms/ "operation/createRoomDeviceProfile") | `zoom_rooms:write:device_profile:admin` |
| [Create a device profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/createRoomDeviceProfile") | `zoom_rooms:write:device_profile:master` |
| [Update Zoom Room settings](https://developers.zoom.us/docs/api/rooms/ "operation/updateZRSettings") | `zoom_rooms:update:room_settings:admin` |
| [Update Zoom Room settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZRSettings") | `zoom_rooms:update:room_settings:master` |
| [List Zoom Room devices](https://developers.zoom.us/docs/api/rooms/ "operation/listZRDevices") | `zoom_rooms:read:list_devices:admin` |
| [List Zoom Room devices](https://developers.zoom.us/docs/api/rooms/ma/ "operation/listZRDevices") | `zoom_rooms:read:list_devices:master` |
| [Update E911 digital signage](https://developers.zoom.us/docs/api/rooms/ "operation/manageE911signage") | `zoom_rooms:update:room_controls:admin` |
| [Update E911 digital signage](https://developers.zoom.us/docs/api/rooms/ma/ "operation/manageE911signage") | `zoom_rooms:update:room_controls:master` |
| [Get Zoom Room profile](https://developers.zoom.us/docs/api/rooms/ "operation/getZRProfile") | `zoom_rooms:read:room:admin` |
| [Get Zoom Room profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRProfile") | `zoom_rooms:read:room:master` |
| [Delete a Zoom Room](https://developers.zoom.us/docs/api/rooms/ "operation/deleteAZoomRoom") | `zoom_rooms:delete:room:admin` |
| [Delete a Zoom Room](https://developers.zoom.us/docs/api/rooms/ma/ "operation/deleteAZoomRoom") | `zoom_rooms:delete:room:master` |
| [Get Zoom Rooms virtual controller URL](https://developers.zoom.us/docs/api/rooms/ "operation/getWebzrcUrl") | `zoom_rooms:read:virtual_controller:admin` |
| [Get Zoom Rooms virtual controller URL](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getWebzrcUrl") | `zoom_rooms:read:virtual_controller:admin` |
| [Update a Zoom Room profile](https://developers.zoom.us/docs/api/rooms/ "operation/updateRoomProfile") | `zoom_rooms:update:room:admin` |
| [Update a Zoom Room profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateRoomProfile") | `zoom_rooms:update:room:master` |
| [Change a Zoom Room's location](https://developers.zoom.us/docs/api/rooms/ "operation/changeZRLocation") | `zoom_rooms:update:room_location:admin` |
| [Change a Zoom Room's location](https://developers.zoom.us/docs/api/rooms/ma/ "operation/changeZRLocation") | `zoom_rooms:update:room_location:master` |
| [List device profiles](https://developers.zoom.us/docs/api/rooms/ "operation/getRoomProfiles") | `zoom_rooms:read:list_device_profiles:admin` |
| [List device profiles](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getRoomProfiles") | `zoom_rooms:read:list_device_profiles:master` |
| [Add a Zoom Room](https://developers.zoom.us/docs/api/rooms/ "operation/addARoom") | `zoom_rooms:write:room:admin` |
| [Add a Zoom Room](https://developers.zoom.us/docs/api/rooms/ma/ "operation/addARoom") | `zoom_rooms:write:room:master` |
| [Get Zoom Room sensor data](https://developers.zoom.us/docs/api/rooms/ "operation/getZRSensorData") | `zoom_rooms:read:sensor_data:admin` |
| [Update a device profile](https://developers.zoom.us/docs/api/rooms/ "operation/updateDeviceProfile") | `zoom_rooms:update:device_profile:admin` |
| [Update a device profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateDeviceProfile") | `zoom_rooms:update:device_profile:master` |
| [Get a device profile](https://developers.zoom.us/docs/api/rooms/ "operation/getRoomProfile") | `zoom_rooms:read:device_profile:admin` |
| [Get a device profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getRoomProfile") | `zoom_rooms:read:device_profile:master` |

### Zoom Rooms Account

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get Zoom Room account profile](https://developers.zoom.us/docs/api/rooms/ "operation/getZRAccountProfile") | `zoom_rooms:read:account_profile:admin` |
| [Get Zoom Room account profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRAccountProfile") | `zoom_rooms:read:account_profile:master` |
| [Update Zoom Room account profile](https://developers.zoom.us/docs/api/rooms/ "operation/updateZRAccProfile") | `zoom_rooms:update:account_profile:admin` |
| [Update Zoom Room account profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZRAccProfile") | `zoom_rooms:update:account_profile:master` |
| [Get Zoom Room account settings](https://developers.zoom.us/docs/api/rooms/ "operation/getZRAccountSettings") | `zoom_rooms:read:account_settings:admin` |
| [Get Zoom Room account settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRAccountSettings") | `zoom_rooms:read:account_settings:master` |
| [Update Zoom Room account settings](https://developers.zoom.us/docs/api/rooms/ "operation/updateZoomRoomAccSettings") | `zoom_rooms:update:account_settings:admin` |
| [Update Zoom Room account settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZoomRoomAccSettings") | `zoom_rooms:update:account_settings:master` |

### Zoom Rooms Calendar

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Start calendar service sync process](https://developers.zoom.us/docs/api/rooms/ "operation/syncACalendarService") | `zoom_rooms:update:calendar_service:admin` |
| [List calendar services](https://developers.zoom.us/docs/api/rooms/ "operation/getCalendarServices") | `zoom_rooms:read:list_calendar_services:admin` |
| [List calendar resources by calendar service](https://developers.zoom.us/docs/api/rooms/ "operation/getCalendarResourcesByServiceId") | `zoom_rooms:read:list_calendar_resources:admin` |
| [Add a calendar resource to a calendar service](https://developers.zoom.us/docs/api/rooms/ "operation/addACalendarResourceToCalendarService") | `zoom_rooms:write:calendar_resource:admin` |
| [Delete a calendar resource](https://developers.zoom.us/docs/api/rooms/ "operation/deleteACalendarResource") | `zoom_rooms:delete:calendar_resource:admin` |
| [Get a calendar resource by ID](https://developers.zoom.us/docs/api/rooms/ "operation/getCalendarResourceById") | `zoom_rooms:read:calendar_resource:admin` |
| [Delete a calendar service](https://developers.zoom.us/docs/api/rooms/ "operation/deleteACalendarService") | `zoom_rooms:delete:calendar_service:admin` |

### Zoom Rooms Content

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List Digital Signage library playlist published rooms](https://developers.zoom.us/docs/api/rooms/ "operation/ListDigitalSignagelibraryplaylistpublishedrooms") | `zoom_rooms:read:digital_signage_library_playlists:admin` |
| [List Digital Signage library playlist published rooms](https://developers.zoom.us/docs/api/rooms/ma/ "operation/ListDigitalSignagelibraryplaylistpublishedrooms") | `zoom_rooms:read:digital_signage_library_playlists:master` |
| [Add Zoom Rooms background image library content](https://developers.zoom.us/docs/api/rooms/ "operation/AddZoomRoomsBackgroundImageLibraryContent") | `zoom_rooms:write:background_library_content:admin` |
| [Update Zoom Rooms Background Image Library Folder](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateaZoomRoomsBackgroundLibraryFolderName") | `zoom_rooms:update:background_library_folder:admin` |
| [List default Zoom Rooms background image library contents](https://developers.zoom.us/docs/api/rooms/ "operation/ListDefaultZoomRoomsBackgroundImageLibrarycontents") | `zoom_rooms:read:background_library_content:admin` |
| [Add a digital signage URL](https://developers.zoom.us/docs/api/rooms/ "operation/AddadigitalsignageURL") | `zoom_rooms:write:digital_signage_library_contents:admin` |
| [Add a digital signage URL](https://developers.zoom.us/docs/api/rooms/ma/ "operation/AddadigitalsignageURL") | `zoom_rooms:write:digital_signage_library_contents:master` |
| [Update Digital Signage library playlist published rooms](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateDigitalSignagelibraryplaylistpublishedrooms") | `zoom_rooms:write:digital_signage_library_playlists:admin` |
| [Update Digital Signage library playlist published rooms](https://developers.zoom.us/docs/api/rooms/ma/ "operation/UpdateDigitalSignagelibraryplaylistpublishedrooms") | `zoom_rooms:write:digital_signage_library_playlists:master` |
| [Add Zoom Rooms Background Image Library Folder](https://developers.zoom.us/docs/api/rooms/ "operation/AddZoomRoomsBackgroundLibraryFolder") | `zoom_rooms:write:background_library_folder:admin` |
| [Delete Zoom Rooms Background Image Library Folder](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteZoomRoomsBackgroundLibraryFolder") | `zoom_rooms:delete:background_library_folder:admin` |
| [Add a Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ "operation/AddaDigitalSignagelibraryplaylist") | `zoom_rooms:write:digital_signage_library_playlists:admin` |
| [Add a Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ma/ "operation/AddaDigitalSignagelibraryplaylist") | `zoom_rooms:write:digital_signage_library_playlists:master` |
| [Delete Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteDigitalSignagelibraryplaylist") | `zoom_rooms:write:digital_signage_library_playlists:admin` |
| [Delete Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ma/ "operation/DeleteDigitalSignagelibraryplaylist") | `zoom_rooms:write:digital_signage_library_playlists:master` |
| [Update Digital Signage library playlist content items](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateDigitalSignagelibraryplaylistcontentitems") | `zoom_rooms:write:digital_signage_library_playlists:admin` |
| [Update Digital Signage library playlist content items](https://developers.zoom.us/docs/api/rooms/ma/ "operation/UpdateDigitalSignagelibraryplaylistcontentitems") | `zoom_rooms:write:digital_signage_library_playlists:master` |
| [Get Zoom Rooms Background Image Library Folder](https://developers.zoom.us/docs/api/rooms/ "operation/GetZoomRoomsBackgroundLibraryFolder") | `zoom_rooms:read:background_library_folder:admin` |
| [Update a Digital Signage content item attributes](https://developers.zoom.us/docs/api/rooms/ "operation/Updateadigitalsignagecontentitemattributes") | `zoom_rooms:write:digital_signage_library_contents:admin` |
| [Update a Digital Signage content item attributes](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Updateadigitalsignagecontentitemattributes") | `zoom_rooms:write:digital_signage_library_contents:master` |
| [List Zoom Rooms Background Image Library Folders](https://developers.zoom.us/docs/api/rooms/ "operation/ListZoomRoomsBackgroundLibraryFolders") | `zoom_rooms:read:background_library_folder:admin` |
| [List Digital Signage library playlists](https://developers.zoom.us/docs/api/rooms/ "operation/ListDigitalSignagelibraryplaylists") | `zoom_rooms:read:digital_signage_library_playlists:admin` |
| [List Digital Signage library playlists](https://developers.zoom.us/docs/api/rooms/ma/ "operation/ListDigitalSignagelibraryplaylists") | `zoom_rooms:read:digital_signage_library_playlists:master` |
| [Update a digital signage content folder](https://developers.zoom.us/docs/api/rooms/ "operation/Updateadigitalsignagecontentfolder") | `zoom_rooms:write:digital_signage_library_contents:admin` |
| [Update a digital signage content folder](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Updateadigitalsignagecontentfolder") | `zoom_rooms:write:digital_signage_library_contents:master` |
| [Add a digital signage content folder](https://developers.zoom.us/docs/api/rooms/ "operation/Addadigitalsignagecontentfolder") | `zoom_rooms:write:digital_signage_library_contents:admin` |
| [Add a digital signage content folder](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Addadigitalsignagecontentfolder") | `zoom_rooms:write:digital_signage_library_contents:master` |
| [Get Digital Signage content folder](https://developers.zoom.us/docs/api/rooms/ "operation/Getdigitalsignagecontentfolderdetails") | `zoom_rooms:read:digital_signage_library_contents:admin` |
| [Get Digital Signage content folder](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Getdigitalsignagecontentfolderdetails") | `zoom_rooms:read:digital_signage_library_contents:master` |
| [Get Digital Signage library playlist content items](https://developers.zoom.us/docs/api/rooms/ "operation/GetDigitalSignagelibraryplaylistcontentitems") | `zoom_rooms:read:digital_signage_library_playlists:admin` |
| [Get Digital Signage library playlist content items](https://developers.zoom.us/docs/api/rooms/ma/ "operation/GetDigitalSignagelibraryplaylistcontentitems") | `zoom_rooms:read:digital_signage_library_playlists:master` |
| [Get Digital Signage content item](https://developers.zoom.us/docs/api/rooms/ "operation/Getdigitalsignagecontentitem") | `zoom_rooms:read:digital_signage_library_contents:admin` |
| [Get Digital Signage content item](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Getdigitalsignagecontentitem") | `zoom_rooms:read:digital_signage_library_contents:master` |
| [Get Zoom Rooms background image library content](https://developers.zoom.us/docs/api/rooms/ "operation/GetZoomRoomsBackgroundImageLibraryContent") | `zoom_rooms:read:background_library_content:admin` |
| [List Zoom Rooms background image library contents](https://developers.zoom.us/docs/api/rooms/ "operation/ListZoomRoomsbackgroundimagelibrarycontents") | `zoom_rooms:read:background_library_content:admin` |
| [Get Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ "operation/GetDigitalSignagelibraryplaylist") | `zoom_rooms:read:digital_signage_library_playlists:admin` |
| [Get Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ma/ "operation/GetDigitalSignagelibraryplaylist") | `zoom_rooms:read:digital_signage_library_playlists:master` |
| [Delete a Digital Signage content item](https://developers.zoom.us/docs/api/rooms/ "operation/Deleteadigitalsignagecontentitem") | `zoom_rooms:write:digital_signage_library_contents:admin` |
| [Delete a Digital Signage content item](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Deleteadigitalsignagecontentitem") | `zoom_rooms:write:digital_signage_library_contents:master` |
| [Add a digital signage image or video](https://developers.zoom.us/docs/api/rooms/ "operation/Adddigitalsignageimageorvideo") | `zoom_rooms:write:digital_signage_library_contents:admin` |
| [Add a digital signage image or video](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Adddigitalsignageimageorvideo") | `zoom_rooms:write:digital_signage_library_contents:master` |
| [Delete a Digital Signage content folder](https://developers.zoom.us/docs/api/rooms/ "operation/Deleteadigitalsignagecontentfolder") | `zoom_rooms:write:digital_signage_library_contents:admin` |
| [Delete a Digital Signage content folder](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Deleteadigitalsignagecontentfolder") | `zoom_rooms:write:digital_signage_library_contents:master` |
| [Update Zoom Rooms background image library content](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateZoomRoomsBackgroundImageLibraryContent") | `zoom_rooms:update:background_library_content:admin` |
| [List Digital Signage content items](https://developers.zoom.us/docs/api/rooms/ "operation/GETListdigitalsignagecontentitems") | `zoom_rooms:read:digital_signage_library_contents:admin` |
| [List Digital Signage content items](https://developers.zoom.us/docs/api/rooms/ma/ "operation/GETListdigitalsignagecontentitems") | `zoom_rooms:read:digital_signage_library_contents:master` |
| [Update a Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateaDigitalSignagelibraryplaylist") | `zoom_rooms:write:digital_signage_library_playlists:admin` |
| [Update a Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ma/ "operation/UpdateaDigitalSignagelibraryplaylist") | `zoom_rooms:write:digital_signage_library_playlists:master` |
| [Update a Digital Signage image or video file](https://developers.zoom.us/docs/api/rooms/ "operation/Updateadigitalsignageimageorvideofile") | `zoom_rooms:write:digital_signage_library_contents:admin` |
| [Update a Digital Signage image or video file](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Updateadigitalsignageimageorvideofile") | `zoom_rooms:write:digital_signage_library_contents:master` |
| [Delete Zoom Rooms Background Image Library Content](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteZoomRoomsBackgroundImageLibraryContent") | `zoom_rooms:delete:background_library_content:admin` |

### Zoom Rooms Devices

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Change Zoom Rooms app version](https://developers.zoom.us/docs/api/rooms/ "operation/changeZoomRoomsAppVersion") | `zoom_rooms:update:device_app_version:admin` |
| [Change Zoom Rooms app version](https://developers.zoom.us/docs/api/rooms/ma/ "operation/changeZoomRoomsAppVersion") | `zoom_rooms:update:device_app_version:master` |
| [Delete a Zoom Room user device](https://developers.zoom.us/docs/api/rooms/ "operation/deleteDevice") | `zoom_rooms:delete:device:admin` |

### Zoom Rooms Location

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Add a location](https://developers.zoom.us/docs/api/rooms/ "operation/addAZRLocation") | `zoom_rooms:write:location:admin` |
| [Add a location](https://developers.zoom.us/docs/api/rooms/ma/ "operation/addAZRLocation") | `zoom_rooms:write:location:master` |
| [Get Zoom Room location structure](https://developers.zoom.us/docs/api/rooms/ "operation/getZRLocationStructure") | `zoom_rooms:read:location_hierarchy:admin` |
| [Get Zoom Room location structure](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRLocationStructure") | `zoom_rooms:read:location_hierarchy:master` |
| [Update Zoom Rooms location structure](https://developers.zoom.us/docs/api/rooms/ "operation/updateZoomRoomsLocationStructure") | `zoom_rooms:update:location_hierarchy:admin` |
| [Update Zoom Rooms location structure](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZoomRoomsLocationStructure") | `zoom_rooms:update:location_hierarchy:master` |
| [Delete a location](https://developers.zoom.us/docs/api/rooms/ "operation/deleteAZRLocation") | `zoom_rooms:write:location:admin` |
| [Delete a location](https://developers.zoom.us/docs/api/rooms/ma/ "operation/deleteAZRLocation") | `zoom_rooms:write:location:master` |
| [Change the assigned parent location](https://developers.zoom.us/docs/api/rooms/ "operation/changeParentLocation") | `zoom_rooms:update:location:admin` |
| [Change the assigned parent location](https://developers.zoom.us/docs/api/rooms/ma/ "operation/changeParentLocation") | `zoom_rooms:update:location:master` |
| [List Zoom Room locations](https://developers.zoom.us/docs/api/rooms/ "operation/listZRLocations") | `zoom_rooms:read:list_locations:admin` |
| [List Zoom Room locations](https://developers.zoom.us/docs/api/rooms/ma/ "operation/listZRLocations") | `zoom_rooms:read:list_locations:master` |
| [Update location settings](https://developers.zoom.us/docs/api/rooms/ "operation/updateZRLocationSettings") | `zoom_rooms:update:location_settings:admin` |
| [Update location settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZRLocationSettings") | `zoom_rooms:update:location_settings:master` |
| [Get location settings](https://developers.zoom.us/docs/api/rooms/ "operation/getZRLocationSettings") | `zoom_rooms:read:location_settings:admin` |
| [Get location settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRLocationSettings") | `zoom_rooms:read:location_settings:master` |
| [Update Zoom Room location profile](https://developers.zoom.us/docs/api/rooms/ "operation/updateZRLocationProfile") | `zoom_rooms:update:location:admin` |
| [Update Zoom Room location profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZRLocationProfile") | `zoom_rooms:update:location:master` |
| [Get Zoom Room location profile](https://developers.zoom.us/docs/api/rooms/ "operation/getZRLocationProfile") | `zoom_rooms:read:location:admin` |
| [Get Zoom Room location profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRLocationProfile") | `zoom_rooms:read:location:master` |

### Zoom Rooms Tags

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Assign Tags to Zoom Rooms By Location ID](https://developers.zoom.us/docs/api/rooms/ "operation/AssignTagsToZoomRoomsByLocationID") | `zoom_rooms:update:room_tag:admin` |
| [List all Zoom Room Tags](https://developers.zoom.us/docs/api/rooms/ "operation/listZoomRoomTags") | `zoom_rooms:read:list_tags:admin` |
| [Assign Tags to a Zoom Room](https://developers.zoom.us/docs/api/rooms/ "operation/AssignTagsToAZoomRoom") | `zoom_rooms:update:room_tag:admin` |
| [Create a new Zoom Rooms Tag](https://developers.zoom.us/docs/api/rooms/ "operation/createZoomRoomTag") | `zoom_rooms:write:tag:admin` |
| [Delete Tag](https://developers.zoom.us/docs/api/rooms/ "operation/deleteZoomRoomTag") | `zoom_rooms:delete:tag:admin` |
| [Un-assign Tags from a Zoom Room](https://developers.zoom.us/docs/api/rooms/ "operation/unassignZoomRoomTag") | `zoom_rooms:delete:room_tag:admin` |
| [Edit Tag](https://developers.zoom.us/docs/api/rooms/ "operation/editZoomRoomTag") | `zoom_rooms:update:tag:admin` |

## Zoom Scheduler


### Routing Forms

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [get routing response](https://developers.zoom.us/docs/api/phone/ "operation/Getroutingresponse") | `scheduler:read:routing`, `scheduler:read:routing:admin` |

### analytics

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Report analytics](https://developers.zoom.us/docs/api/phone/ "operation/report_analytics") | `scheduler:read:analytics`, `scheduler:read:analytics:admin` |

### availability

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get availability](https://developers.zoom.us/docs/api/phone/ "operation/get_availability") | `scheduler:read:availability`, `scheduler:read:availability:admin` |
| [Patch availability](https://developers.zoom.us/docs/api/phone/ "operation/patch_availability") | `scheduler:update:availability`, `scheduler:update:availability:admin` |
| [Insert availability](https://developers.zoom.us/docs/api/phone/ "operation/insert_availability") | `scheduler:write:availability`, `scheduler:write:availability:admin` |
| [Delete availability](https://developers.zoom.us/docs/api/phone/ "operation/delete_availability") | `scheduler:delete:availability`, `scheduler:delete:availability:admin` |
| [List availability](https://developers.zoom.us/docs/api/phone/ "operation/list_availability") | `scheduler:read:list_availability`, `scheduler:read:list_availability:admin` |

### scheduled events

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Patch scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/patch_scheduled_events") | `scheduler:update:scheduled_event`, `scheduler:update:scheduled_event:admin` |
| [Get scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/get_scheduled_events") | `scheduler:read:scheduled_event`, `scheduler:read:scheduled_event:admin` |
| [Get scheduled event attendee](https://developers.zoom.us/docs/api/phone/ "operation/get_scheduled_event_attendee") | `scheduler:read:scheduled_event_attendee`, `scheduler:read:scheduled_event_attendee:admin` |
| [List scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/list_scheduled_events") | `scheduler:read:list_scheduled_events`, `scheduler:read:list_scheduled_events:admin` |
| [Delete scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/delete_scheduled_events") | `scheduler:delete:scheduled_event`, `scheduler:delete:scheduled_event:admin` |

### schedules

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List schedules](https://developers.zoom.us/docs/api/phone/ "operation/list_schedules") | `scheduler:read:list_schedule`, `scheduler:read:list_schedule:admin` |
| [Patch schedules](https://developers.zoom.us/docs/api/phone/ "operation/patch_schedule") | `scheduler:update:patch_schedule`, `scheduler:update:patch_schedule:admin` |
| [Insert schedules](https://developers.zoom.us/docs/api/phone/ "operation/insert_schedule") | `scheduler:write:insert_schedule`, `scheduler:write:insert_schedule:admin` |
| [Get schedules](https://developers.zoom.us/docs/api/phone/ "operation/get_schedule") | `scheduler:read:get_schedule`, `scheduler:read:get_schedule:admin` |
| [Delete schedules](https://developers.zoom.us/docs/api/phone/ "operation/delete_schedules") | `scheduler:delete:delete_schedule`, `scheduler:delete:delete_schedule:admin` |

### scheduling links

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Single use link](https://developers.zoom.us/docs/api/phone/ "operation/single_use_link") | `scheduler:write:single_use_link`, `scheduler:write:single_use_link:admin` |

### shares

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create shares](https://developers.zoom.us/docs/api/phone/ "operation/create_shares") | `scheduler:write:share`, `scheduler:write:share:admin` |

### team

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List team](https://developers.zoom.us/docs/api/phone/ "operation/Listteam") | `scheduler:read:get_schedule`, `scheduler:read:get_schedule:admin` |

### users

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get user](https://developers.zoom.us/docs/api/phone/ "operation/get_user") | `scheduler:read:user`, `scheduler:read:user:admin` |

## Zoom User


### Divisions

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Create a division](https://developers.zoom.us/docs/api/users/ "operation/Createadivision") | `division:write:division:admin` |
| [Get a division](https://developers.zoom.us/docs/api/users/ "operation/Getdivision") | `division:read:division:admin` |
| [List divisions](https://developers.zoom.us/docs/api/users/ "operation/listDivisions") | `division:read:list_divisions:admin` |
| [List division members](https://developers.zoom.us/docs/api/users/ "operation/listDivisionMembers") | `division:read:member:admin` |
| [Delete a division](https://developers.zoom.us/docs/api/users/ "operation/Deletedivision") | `division:delete:division:admin` |
| [Assign a division](https://developers.zoom.us/docs/api/users/ "operation/assigndivisionMember") | `division:write:member:admin` |
| [Update a division](https://developers.zoom.us/docs/api/users/ "operation/Updateadivision") | `division:update:division:admin` |

### Groups

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/delGroupVB") | `group:delete:virtual_background_files:admin` |
| [Delete Virtual Background files](https://developers.zoom.us/docs/api/users/ma/ "operation/delGroupVB") | `group:delete:virtual_background_files:master` |
| [Upload Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/uploadGroupVB") | `group:write:virtual_background_files:admin` |
| [Upload Virtual Background files](https://developers.zoom.us/docs/api/users/ma/ "operation/uploadGroupVB") | `group:write:virtual_background_files:master` |
| [List group channels](https://developers.zoom.us/docs/api/users/ "operation/groupChannels") | `group:read:list_channels:admin` |
| [List group channels](https://developers.zoom.us/docs/api/users/ma/ "operation/groupChannels") | `group:read:list_channels:master` |
| [Add group members](https://developers.zoom.us/docs/api/users/ "operation/groupMembersCreate") | `group:write:member:admin` |
| [Add group members](https://developers.zoom.us/docs/api/users/ma/ "operation/groupMembersCreate") | `group:write:member:master` |
| [Delete a group admin](https://developers.zoom.us/docs/api/users/ "operation/groupAdminsDelete") | `group:delete:administrator:admin` |
| [Delete a group admin](https://developers.zoom.us/docs/api/users/ma/ "operation/groupAdminsDelete") | `group:delete:administrator:master` |
| [Update a group](https://developers.zoom.us/docs/api/users/ "operation/groupUpdate") | `group:update:group:admin` |
| [Update a group](https://developers.zoom.us/docs/api/users/ma/ "operation/groupUpdate") | `group:update:group:master` |
| [Update locked settings](https://developers.zoom.us/docs/api/users/ "operation/groupLockedSettings") | `group:update:lock_settings:admin` |
| [Update locked settings](https://developers.zoom.us/docs/api/users/ma/ "operation/groupLockedSettings") | `group:update:lock_settings:master` |
| [Create a group](https://developers.zoom.us/docs/api/users/ "operation/groupCreate") | `group:write:group:admin` |
| [Create a group](https://developers.zoom.us/docs/api/users/ma/ "operation/groupCreate") | `group:write:group:master` |
| [Get locked settings](https://developers.zoom.us/docs/api/users/ "operation/getGroupLockSettings") | `group:read:lock_settings:admin` |
| [Get locked settings](https://developers.zoom.us/docs/api/users/ma/ "operation/getGroupLockSettings") | `group:read:lock_settings:master` |
| [Update a group's settings](https://developers.zoom.us/docs/api/users/ "operation/updateGroupSettings") | `group:update:settings:admin` |
| [Update a group's settings](https://developers.zoom.us/docs/api/users/ma/ "operation/updateGroupSettings") | `group:update:settings:master` |
| [Update a group's webinar registration settings](https://developers.zoom.us/docs/api/users/ "operation/groupSettingsRegistrationUpdate") | `group:update:registration_settings:admin` |
| [Update a group's webinar registration settings](https://developers.zoom.us/docs/api/users/ma/ "operation/groupSettingsRegistrationUpdate") | `group:update:registration_settings:master` |
| [List group admins](https://developers.zoom.us/docs/api/users/ "operation/groupAdmins") | `group:read:administrator:admin` |
| [List group admins](https://developers.zoom.us/docs/api/users/ma/ "operation/groupAdmins") | `group:read:administrator:master` |
| [Delete a group member](https://developers.zoom.us/docs/api/users/ "operation/groupMembersDelete") | `group:delete:member:admin` |
| [Delete a group member](https://developers.zoom.us/docs/api/users/ma/ "operation/groupMembersDelete") | `group:delete:member:master` |
| [List groups](https://developers.zoom.us/docs/api/users/ "operation/groups") | `group:read:list_groups:admin` |
| [List groups](https://developers.zoom.us/docs/api/users/ma/ "operation/groups") | `group:read:list_groups:master` |
| [Get a group](https://developers.zoom.us/docs/api/users/ "operation/group") | `group:read:group:admin` |
| [Get a group](https://developers.zoom.us/docs/api/users/ma/ "operation/group") | `group:read:group:master` |
| [Get a group's settings](https://developers.zoom.us/docs/api/users/ "operation/getGroupSettings") | `group:read:settings:admin` |
| [Get a group's settings](https://developers.zoom.us/docs/api/users/ma/ "operation/getGroupSettings") | `group:read:settings:master` |
| [Add group admins](https://developers.zoom.us/docs/api/users/ "operation/groupAdminsCreate") | `group:write:administrator:admin` |
| [List group members](https://developers.zoom.us/docs/api/users/ "operation/groupMembers") | `group:read:list_members:admin` |
| [List group members](https://developers.zoom.us/docs/api/users/ma/ "operation/groupMembers") | `group:read:list_members:master` |
| [Update a group member](https://developers.zoom.us/docs/api/users/ "operation/updateAGroupMember") | `group:update:member:admin` |
| [Update a group member](https://developers.zoom.us/docs/api/users/ma/ "operation/updateAGroupMember") | `group:update:member:master` |
| [Delete a group](https://developers.zoom.us/docs/api/users/ "operation/groupDelete") | `group:delete:group:admin` |
| [Delete a group](https://developers.zoom.us/docs/api/users/ma/ "operation/groupDelete") | `group:delete:group:master` |
| [Get a group's webinar registration settings](https://developers.zoom.us/docs/api/users/ "operation/groupSettingsRegistration") | `group:read:registration_settings:admin` |
| [Get a group's webinar registration settings](https://developers.zoom.us/docs/api/users/ma/ "operation/groupSettingsRegistration") | `group:read:registration_settings:master` |

### Users

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List a user's collaboration devices](https://developers.zoom.us/docs/api/users/ "operation/listCollaborationDevices") | `user:read:list_collaboration_devices`, `user:read:list_collaboration_devices:admin` |
| [Get meeting summary templates](https://developers.zoom.us/docs/api/users/ "operation/Getmeetingsummarytemplates") | `user:read:settings`, `user:read:settings:admin` |
| [Get user permissions](https://developers.zoom.us/docs/api/users/ "operation/userPermission") | `user:read:list_permissions`, `user:read:list_permissions:admin` |
| [Get user permissions](https://developers.zoom.us/docs/api/users/ma/ "operation/userPermission") | `user:read:list_permissions:master` |
| [Delete a scheduler](https://developers.zoom.us/docs/api/users/ "operation/userSchedulerDelete") | `user:delete:scheduler`, `user:delete:scheduler:admin` |
| [Delete a scheduler](https://developers.zoom.us/docs/api/users/ma/ "operation/userSchedulerDelete") | `user:delete:scheduler:master` |
| [Get user settings](https://developers.zoom.us/docs/api/users/ "operation/userSettings") | `user:read:settings`, `user:read:settings:admin` |
| [Get user settings](https://developers.zoom.us/docs/api/users/ma/ "operation/userSettings") | `user:read:settings:master` |
| [Add assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistantCreate") | `user:write:assistant`, `user:write:assistant:admin` |
| [Add assistants](https://developers.zoom.us/docs/api/users/ma/ "operation/userAssistantCreate") | `user:write:assistant:master` |
| [Update a user's presence status](https://developers.zoom.us/docs/api/users/ "operation/updatePresenceStatus") | `user:update:presence_status`, `user:update:presence_status:admin` |
| [Get a user](https://developers.zoom.us/docs/api/users/ "operation/user") | `user:read:user`, `user:read:user:admin` |
| [Get a user](https://developers.zoom.us/docs/api/users/ma/ "operation/user") | `user:read:user:master` |
| [Upload a user's profile picture](https://developers.zoom.us/docs/api/users/ "operation/userPicture") | `user:write:profile_picture`, `user:write:profile_picture:admin` |
| [Upload a user's profile picture](https://developers.zoom.us/docs/api/users/ma/ "operation/userPicture") | `user:write:profile_picture:master` |
| [Update user status](https://developers.zoom.us/docs/api/users/ "operation/userStatus") | `user:update:status`, `user:update:status:admin` |
| [Update user status](https://developers.zoom.us/docs/api/users/ma/ "operation/userStatus") | `user:update:status:master` |
| [Get user summary](https://developers.zoom.us/docs/api/users/ "operation/userSummary") | `user:read:summary:admin` |
| [Get user summary](https://developers.zoom.us/docs/api/users/ma/ "operation/userSummary") | `user:read:summary:master` |
| [Delete user schedulers](https://developers.zoom.us/docs/api/users/ "operation/userSchedulersDelete") | `user:delete:scheduler`, `user:delete:scheduler:admin` |
| [Delete user schedulers](https://developers.zoom.us/docs/api/users/ma/ "operation/userSchedulersDelete") | `user:delete:scheduler:master` |
| [Get a user presence status](https://developers.zoom.us/docs/api/users/ "operation/getUserPresenceStatus") | `user:read:presence_status`, `user:read:presence_status:admin` |
| [List user schedulers](https://developers.zoom.us/docs/api/users/ "operation/userSchedulers") | `user:read:list_schedulers`, `user:read:list_schedulers:admin` |
| [List user schedulers](https://developers.zoom.us/docs/api/users/ma/ "operation/userSchedulers") | `user:read:list_schedulers:master` |
| [Delete a user assistant](https://developers.zoom.us/docs/api/users/ "operation/userAssistantDelete") | `user:delete:assistant`, `user:delete:assistant:admin` |
| [Delete a user assistant](https://developers.zoom.us/docs/api/users/ma/ "operation/userAssistantDelete") | `user:delete:assistant:master` |
| [Delete user assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistantsDelete") | `user:delete:assistant`, `user:delete:assistant:admin` |
| [Delete user assistants](https://developers.zoom.us/docs/api/users/ma/ "operation/userAssistantsDelete") | `user:delete:assistant:master` |
| [List user assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistants") | `user:read:list_assistants`, `user:read:list_assistants:admin` |
| [List user assistants](https://developers.zoom.us/docs/api/users/ma/ "operation/userAssistants") | `user:read:list_assistants:master` |
| [Delete a user](https://developers.zoom.us/docs/api/users/ "operation/userDelete") | `user:delete:user`, `user:delete:user:admin` |
| [Delete a user](https://developers.zoom.us/docs/api/users/ma/ "operation/userDelete") | `user:delete:user:master` |
| [Get the user's ZAK](https://developers.zoom.us/docs/api/users/ "operation/userZak") | `user:read:zak`, `user:read:zak:admin` |
| [Update a user's email](https://developers.zoom.us/docs/api/users/ "operation/userEmailUpdate") | `user:update:email`, `user:update:email:admin` |
| [Update a user's email](https://developers.zoom.us/docs/api/users/ma/ "operation/userEmailUpdate") | `user:update:email:master` |
| [List users](https://developers.zoom.us/docs/api/users/ "operation/users") | `user:read:list_users:admin` |
| [List users](https://developers.zoom.us/docs/api/users/ma/ "operation/users") | `user:read:list_users:master` |
| [Revoke a user's SSO token](https://developers.zoom.us/docs/api/users/ "operation/userSSOTokenDelete") | `user:delete:token`, `user:delete:token:admin` |
| [Revoke a user's SSO token](https://developers.zoom.us/docs/api/users/ma/ "operation/userSSOTokenDelete") | `user:delete:token:master` |
| [Update a user](https://developers.zoom.us/docs/api/users/ "operation/userUpdate") | `user:update:user`, `user:update:user:admin` |
| [Update a user](https://developers.zoom.us/docs/api/users/ma/ "operation/userUpdate") | `user:update:user:master` |
| [Delete Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/delUserVB") | `user:delete:virtual_background_files`, `user:delete:virtual_background_files:admin` |
| [Delete Virtual Background files](https://developers.zoom.us/docs/api/users/ma/ "operation/delUserVB") | `user:delete:virtual_background_files:master` |
| [Upload Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/uploadVBuser") | `user:write:virtual_background_files`, `user:write:virtual_background_files:admin` |
| [Upload Virtual Background files](https://developers.zoom.us/docs/api/users/ma/ "operation/uploadVBuser") | `user:write:virtual_background_files:master` |
| [Get a user's token](https://developers.zoom.us/docs/api/users/ "operation/userToken") | `user:read:token`, `user:read:token:admin` |
| [Get a user's token](https://developers.zoom.us/docs/api/users/ma/ "operation/userToken") | `user:read:token:master` |
| [Bulk update features for users](https://developers.zoom.us/docs/api/users/ "operation/bulkUpdateFeature") | `user:write:feature:admin` |
| [Bulk update features for users](https://developers.zoom.us/docs/api/users/ma/ "operation/bulkUpdateFeature") | `user:write:feature:master` |
| [Update user settings](https://developers.zoom.us/docs/api/users/ "operation/userSettingsUpdate") | `user:update:settings`, `user:update:settings:admin` |
| [Update user settings](https://developers.zoom.us/docs/api/users/ma/ "operation/userSettingsUpdate") | `user:update:settings:master` |
| [Create users](https://developers.zoom.us/docs/api/users/ "operation/userCreate") | `user:write:user:admin` |
| [Create users](https://developers.zoom.us/docs/api/users/ma/ "operation/userCreate") | `user:write:user:master` |
| [Get collaboration device detail](https://developers.zoom.us/docs/api/users/ "operation/getCollaborationDevice") | `user:read:collaboration_device`, `user:read:collaboration_device:admin` |
| [Check a user's PM room](https://developers.zoom.us/docs/api/users/ "operation/userVanityName") | `user:read:pm_room`, `user:read:pm_room:admin` |
| [Update a user's password](https://developers.zoom.us/docs/api/users/ "operation/userPassword") | `user:update:password`, `user:update:password:admin` |
| [Update a user's password](https://developers.zoom.us/docs/api/users/ma/ "operation/userPassword") | `user:update:password:master` |
| [Check a user email](https://developers.zoom.us/docs/api/users/ "operation/userEmail") | `user:read:email`, `user:read:email:admin` |

## Zoom Video Management


### Channels

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Update channel](https://developers.zoom.us/docs/api/video-management/ "operation/UpdateVideoChannel") | `video_mgmt:update:channel`, `video_mgmt:update:channel:admin` |
| [List channels](https://developers.zoom.us/docs/api/video-management/ "operation/listVideoChannels") | `video_mgmt:read:list_channels`, `video_mgmt:read:list_channels:admin` |
| [Get channel details](https://developers.zoom.us/docs/api/video-management/ "operation/getChannelDetail") | `video_mgmt:read:channel`, `video_mgmt:read:channel:admin` |
| [Channel actions](https://developers.zoom.us/docs/api/video-management/ "operation/channelActions") | `video_mgmt:update:channel`, `video_mgmt:update:channel:admin` |
| [Create a channel](https://developers.zoom.us/docs/api/video-management/ "operation/createChannel") | `video_mgmt:write:channel`, `video_mgmt:write:channel:admin` |
| [Delete channel](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannel") | `video_mgmt:delete:channel`, `video_mgmt:delete:channel:admin` |

### Permissions

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/listChannelPermissions") | `video_mgmt:read:list_permissions`, `video_mgmt:read:list_permissions:admin` |
| [Update channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/updateChannelPermissions") | `video_mgmt:update:permissions`, `video_mgmt:update:permissions:admin` |
| [Create channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/createChannelPermissions") | `video_mgmt:write:permissions`, `video_mgmt:write:permissions:admin` |
| [Delete channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannelPermissions") | `video_mgmt:delete:permissions`, `video_mgmt:delete:permissions:admin` |

### Playlists

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Delete playlist](https://developers.zoom.us/docs/api/video-management/ "operation/DeletePlaylist") | `video_mgmt:delete:playlist`, `video_mgmt:delete:playlist:admin` |
| [Add channel playlists](https://developers.zoom.us/docs/api/video-management/ "operation/AddChannelPlaylists") | `video_mgmt:write:channel_playlists`, `video_mgmt:write:channel_playlists:admin` |
| [List playlists](https://developers.zoom.us/docs/api/video-management/ "operation/ListPlaylists") | `video_mgmt:read:list_playlists`, `video_mgmt:read:list_playlists:admin` |
| [List channel playlists](https://developers.zoom.us/docs/api/video-management/ "operation/ListChannelPlaylists") | `video_mgmt:read:list_channel_playlists`, `video_mgmt:read:list_channel_playlists:admin` |
| [Create a playlist](https://developers.zoom.us/docs/api/video-management/ "operation/createPlaylist") | `video_mgmt:write:playlist`, `video_mgmt:write:playlist:admin` |
| [Delete channel playlists](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannelPlaylists") | `video_mgmt:delete:channel_playlists`, `video_mgmt:delete:channel_playlists:admin` |
| [Update playlist](https://developers.zoom.us/docs/api/video-management/ "operation/UpdatePlaylist") | `video_mgmt:update:playlist`, `video_mgmt:update:playlist:admin` |

### Videos

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [List playlist videos](https://developers.zoom.us/docs/api/video-management/ "operation/ListPlaylistVideos") | `video_mgmt:read:list_playlist_videos`, `video_mgmt:read:list_playlist_videos:admin` |
| [Delete playlist videos](https://developers.zoom.us/docs/api/video-management/ "operation/DeletePlaylistVideos") | `video_mgmt:delete:playlist_videos`, `video_mgmt:delete:playlist_videos:admin` |
| [Add playlist videos](https://developers.zoom.us/docs/api/video-management/ "operation/AddPlaylistVideos") | `video_mgmt:write:playlist_videos`, `video_mgmt:write:playlist_videos:admin` |
| [List all videos](https://developers.zoom.us/docs/api/video-management/ "operation/ListAllVideos") | `video_mgmt:read:list_videos`, `video_mgmt:read:list_videos:admin` |
| [Add channel videos](https://developers.zoom.us/docs/api/video-management/ "operation/AddChannelVideos") | `video_mgmt:write:channel_videos`, `video_mgmt:write:channel_videos:admin` |
| [List channel videos](https://developers.zoom.us/docs/api/video-management/ "operation/ListChannelVideos") | `video_mgmt:read:list_channel_videos`, `video_mgmt:read:list_channel_videos:admin` |
| [Delete channel videos](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannelVideos") | `video_mgmt:delete:channel_videos`, `video_mgmt:delete:channel_videos:admin` |

### files

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Upload file for video management](https://developers.zoom.us/docs/api/video-management/ "operation/uploadVODtFile") | `video_mgmt:write:file`, `video_mgmt:write:file:admin` |

## Zoom Virtual Agent


### Knowledge Management

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get articles](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetArticles") | `zva:read:list_km_articles`, `zva:read:list_km_articles:admin` |
| [Get sync](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetSync") | `zva:read:km_kb:admin` |
| [Get article](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetArticle") | `zva:read:km_article`, `zva:read:km_article:admin` |
| [Delete article](https://developers.zoom.us/docs/api/virtual-agent/ "operation/DeleteArticle") | `zva:delete:km_article`, `zva:delete:km_article:admin` |
| [Create sync request](https://developers.zoom.us/docs/api/virtual-agent/ "operation/CreateSyncRequest") | `zva:update:km_kb:admin` |
| [Update article](https://developers.zoom.us/docs/api/virtual-agent/ "operation/UpdateArticle") | `zva:update:km_article`, `zva:update:km_article:admin` |
| [Create article](https://developers.zoom.us/docs/api/virtual-agent/ "operation/CreateArticle") | `zva:write:km_article`, `zva:write:km_article:admin` |

### Report

| API Endpoint | Granular Scopes |
|--------------|-----------------|
| [Get ZVA engagements](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVAEngagements") | `zva:read:list_engagements:admin` |
| [Get ZVA query details](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVAQueryDetails") | `zva:read:list_queries:admin` |
| [Get ZVA Surveys](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVASurveys") | `zva:read:list_surveys:admin` |
| [Get ZVA variable details](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVAengagementvariabledetails") | `zva:read:list_variables:admin` |
| [Get ZVA transcripts](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVATranscripts") | `zva:read:list_transcripts:admin` |