# Classic OAuth Scopes

> Source: https://developers.zoom.us/docs/integrations/oauth-scopes/

> Everything Skills updated the links in this snapshot. Each operation opens its Zoom API family. Search that page for the operation name. The link title retains the original operation identifier for comparison. Check current scopes before use.

## Account

### account:master

View and manage sub accounts

**Associated APIs:**

- [Update the account owner](https://developers.zoom.us/docs/api/accounts/ma/ "operation/UpdateTheAccountOwner")
- [Get sub account details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/GetSubAccountDetails")
- [Get account's managed domains](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountManagedDomain")
- [List upcoming renewal accounts](https://developers.zoom.us/docs/api/billing/ma/ "operation/Getupcomingrenewalaccounts")
- [Delete virtual background files](https://developers.zoom.us/docs/api/accounts/ma/ "operation/delVB")
- [Create a sub account](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountCreate")
- [Update options](https://developers.zoom.us/docs/api/accounts/ma/ "operation/UpdateOptions")
- [Get plan usage](https://developers.zoom.us/docs/api/billing/ma/ "operation/GetPlanUsage")
- [Get account's trusted domains](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountTrustedDomain")
- [List sub accounts](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accounts")
- [Disassociate a sub account](https://developers.zoom.us/docs/api/accounts/ma/ "operation/DisassociateASubAccount")
- [Upload virtual background files](https://developers.zoom.us/docs/api/accounts/ma/ "operation/uploadVB")

### account:read:admin

View account info

**Associated APIs:**

- [Get locked settings](https://developers.zoom.us/docs/api/accounts/ "operation/getAccountLockSettings")
- [Get indicators settings](https://developers.zoom.us/docs/api/iq/ "operation/accountIndicatorsSettings")
- [Get an account's webinar registration settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountSettingsRegistration")
- [Get account settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountSettings")
- [Get account's managed domains](https://developers.zoom.us/docs/api/accounts/ "operation/accountManagedDomain")
- [Get account's trusted domains](https://developers.zoom.us/docs/api/accounts/ "operation/accountTrustedDomain")
- [Get indicators settings [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/accountSettingsIndicatorsDeprecated")

### account:write:admin

View and manage account info

**Associated APIs:**

- [Update locked settings](https://developers.zoom.us/docs/api/accounts/ "operation/UpdateLockedSettings")
- [Get locked settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getAccountLockSettings")
- [Get indicators settings](https://developers.zoom.us/docs/api/iq/ "operation/accountIndicatorsSettings")
- [Update the account owner](https://developers.zoom.us/docs/api/accounts/ "operation/UpdateTheAccountOwner")
- [Upload virtual background files](https://developers.zoom.us/docs/api/accounts/ma/ "operation/uploadVB")
- [Update account settings](https://developers.zoom.us/docs/api/accounts/ "operation/accountSettingsUpdate")
- [Get indicators settings [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/accountSettingsIndicatorsDeprecated")
- [Get an account's webinar registration settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountSettingsRegistration")
- [Delete virtual background files](https://developers.zoom.us/docs/api/accounts/ma/ "operation/delVB")
- [Update an account's webinar registration settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountSettingsRegistrationUpdate")
- [Get account settings](https://developers.zoom.us/docs/api/accounts/ma/ "operation/accountSettings")

## Billing

### billing:master

View and manage sub account's billing info

**Associated APIs:**

- [Subscribe an account to a plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/SubscribeAccountToAPlan")
- [Get invoice details](https://developers.zoom.us/docs/api/billing/ma/ "operation/GetInvoiceDetails")
- [Cancel additional plans](https://developers.zoom.us/docs/api/billing/ma/ "operation/CancelAdditionalPlans")
- [Get account plan information](https://developers.zoom.us/docs/api/billing/ma/ "operation/GetAccountPlanInformation")
- [Generate sub accounts' billing invoice reports](https://developers.zoom.us/docs/api/billing/ma/ "operation/generateSubInvoiceReport")
- [Get billing information](https://developers.zoom.us/docs/api/billing/ma/ "operation/GetBillingInformation")
- [Delete subaccounts' billing invoice report](https://developers.zoom.us/docs/api/billing/ma/ "operation/deleteBillingInvoiceReport")
- [Subscribe subaccount to an additional plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/SubscribeAccountToAnAdditionalPlan")
- [Update an account's additional plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/UpdateAnAccount'sAdditionalPlan")
- [Download an invoice file](https://developers.zoom.us/docs/api/billing/ma/ "operation/downloadInvoicePDF")
- [Update a base plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/UpdateABasePlan")
- [List upcoming renewal accounts](https://developers.zoom.us/docs/api/billing/ma/ "operation/Getupcomingrenewalaccounts")
- [List billing invoices](https://developers.zoom.us/docs/api/billing/ma/ "operation/ListBillingInvoices")
- [List sub accounts' billing invoice reports](https://developers.zoom.us/docs/api/billing/ma/ "operation/listSubInvoiceReport")
- [Download subaccounts' billing invoice reports](https://developers.zoom.us/docs/api/billing/ma/ "operation/downloadBillingInvoiceReport")
- [Download an invoice file (v2)](https://developers.zoom.us/docs/api/billing/ma/ "operation/downloadInvoicePDFFile")
- [Cancel a base plan](https://developers.zoom.us/docs/api/billing/ma/ "operation/CancelABasePlan")
- [Update billing information](https://developers.zoom.us/docs/api/billing/ma/ "operation/UpdateBillingInformation")
- [Get plan usage](https://developers.zoom.us/docs/api/billing/ma/ "operation/GetPlanUsage")

## Calendar

### calendar:read

View calendar

**Associated APIs:**

- [Get the specified user calendar settings of the authenticated user](https://developers.zoom.us/docs/api/calendar/ "operation/Getsetting")
- [Get the color definitions for calendars and events](https://developers.zoom.us/docs/api/calendar/ "operation/Getcolor")
- [Query freebusy information for a set of calendars](https://developers.zoom.us/docs/api/calendar/ "operation/Queryfreebusy")
- [List ACL rules of specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Listacl")
- [List all user calendar settings of the authenticated user](https://developers.zoom.us/docs/api/calendar/ "operation/Listsettings")
- [Get a specified calendar from the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/GetcalendarList")
- [Get the specified event on the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Getevent")
- [List events on the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Listevent")
- [List the calendars in the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/ListcalendarList")
- [Get the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Getcalendar")
- [List all instances of the specified recurring event](https://developers.zoom.us/docs/api/calendar/ "operation/Instanceevent")
- [Get the specified ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Getacl")

### calendar:read:admin

View calendar

**Associated APIs:**

- [Get the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Getcalendar")
- [Get the specified event on the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Getevent")
- [Query freebusy information for a set of calendars](https://developers.zoom.us/docs/api/calendar/ "operation/Queryfreebusy")
- [List ACL rules of specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Listacl")
- [Get the specified user calendar settings of the authenticated user](https://developers.zoom.us/docs/api/calendar/ "operation/Getsetting")
- [List all user calendar settings of the authenticated user](https://developers.zoom.us/docs/api/calendar/ "operation/Listsettings")
- [List all instances of the specified recurring event](https://developers.zoom.us/docs/api/calendar/ "operation/Instanceevent")
- [Get the color definitions for calendars and events](https://developers.zoom.us/docs/api/calendar/ "operation/Getcolor")
- [Get the specified ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Getacl")
- [List events on the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Listevent")
- [Get a specified calendar from the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/GetcalendarList")
- [List the calendars in the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/ListcalendarList")

### calendar:write

Manage calendar

**Associated APIs:**

- [Insert an existing calendar to the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/InsertcalendarList")
- [Insert a new event to the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Insertevent")
- [Quick add an event to the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Quickaddevent")
- [Delete a calendar owned by a user](https://developers.zoom.us/docs/api/calendar/ "operation/Deletecalendar")
- [Move the specified event from a calendar to another specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Moveevent")
- [Update the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Patchcalendar")
- [Import event to the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Importevent")
- [Create a new secondary calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Insertcalendar")
- [Create a new ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Insertacl")
- [Delete an existing ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Deleteacl")
- [Delete an existing calendar from the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/DeletecalendarList")
- [Update the specified event on the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Patchevent")
- [Update the specified ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Patchacl")
- [Update an existing calendar in the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/PatchcalendarList")
- [Patch the specified user calendar settings of the authenticated user](https://developers.zoom.us/docs/api/calendar/ "operation/Patchsetting")
- [Delete an existing event from the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Deleteevent")

### calendar:write:admin

Manage calendar

**Associated APIs:**

- [Delete an existing ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Deleteacl")
- [Create a new ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Insertacl")
- [Delete an existing event from the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Deleteevent")
- [Quick add an event to the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Quickaddevent")
- [Delete an existing calendar from the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/DeletecalendarList")
- [Update the specified event on the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Patchevent")
- [Insert an existing calendar to the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/InsertcalendarList")
- [Insert a new event to the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Insertevent")
- [Create a new secondary calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Insertcalendar")
- [Update an existing calendar in the user's own calendarList](https://developers.zoom.us/docs/api/calendar/ "operation/PatchcalendarList")
- [Patch the specified user calendar settings of the authenticated user](https://developers.zoom.us/docs/api/calendar/ "operation/Patchsetting")
- [Import event to the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Importevent")
- [Update the specified ACL rule](https://developers.zoom.us/docs/api/calendar/ "operation/Patchacl")
- [Update the specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Patchcalendar")
- [Delete a calendar owned by a user](https://developers.zoom.us/docs/api/calendar/ "operation/Deletecalendar")
- [Move the specified event from a calendar to another specified calendar](https://developers.zoom.us/docs/api/calendar/ "operation/Moveevent")

## Chat

### chat:read

View Chat Message Info

**Associated APIs:**

- [List shared space members](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceMembers")
- [List shared spaces](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaces")
- [List custom emojis](https://developers.zoom.us/docs/api/chat/ "operation/listCustomEmojis")
- [Get file info](https://developers.zoom.us/docs/api/chat/ "operation/getFileInfo")
- [List pinned history messages of channel](https://developers.zoom.us/docs/api/chat/ "operation/listChannelPinnedMessages")
- [Get a shared space](https://developers.zoom.us/docs/api/chat/ "operation/getASharedSpace")
- [List shared space channels](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceChannels")

### chat:read:admin

View Chat Message Info

**Associated APIs:**

- [List custom emojis](https://developers.zoom.us/docs/api/chat/ "operation/listCustomEmojis")
- [List shared space channels](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceChannels")
- [Get a shared space](https://developers.zoom.us/docs/api/chat/ "operation/getASharedSpace")
- [List shared space members](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceMembers")
- [List pinned history messages of channel](https://developers.zoom.us/docs/api/chat/ "operation/listChannelPinnedMessages")
- [List shared spaces](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaces")

### chat:write

Manage Chat Message Info

**Associated APIs:**

- [Delete a shared space](https://developers.zoom.us/docs/api/chat/ "operation/deleteSpace")
- [Create a shared space](https://developers.zoom.us/docs/api/chat/ "operation/createSpace")
- [List shared space members](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceMembers")
- [Add a custom emoji](https://developers.zoom.us/docs/api/chat/ "operation/addACustomEmoji")
- [Demote shared space administrators to members](https://developers.zoom.us/docs/api/chat/ "operation/demoteSpaceAdmins")
- [List custom emojis](https://developers.zoom.us/docs/api/chat/ "operation/listCustomEmojis")
- [Promote shared space members to administrators](https://developers.zoom.us/docs/api/chat/ "operation/promoteSpaceMembers")
- [Remove members from a shared space](https://developers.zoom.us/docs/api/chat/ "operation/deleteSpaceMembers")
- [Delete a chat file](https://developers.zoom.us/docs/api/chat/ "operation/deleteChatFile")
- [Update shared space settings](https://developers.zoom.us/docs/api/chat/ "operation/updateSharedSpaceSettings")
- [Transfer shared space ownership](https://developers.zoom.us/docs/api/chat/ "operation/transferSpaceOwner")
- [Move shared space channels](https://developers.zoom.us/docs/api/chat/ "operation/updateSharedSpaceChannels")
- [List pinned history messages of channel](https://developers.zoom.us/docs/api/chat/ "operation/listChannelPinnedMessages")
- [Delete a custom emoji](https://developers.zoom.us/docs/api/chat/ "operation/DeleteCustomEmoji")
- [Get a shared space](https://developers.zoom.us/docs/api/chat/ "operation/getASharedSpace")
- [List shared space channels](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceChannels")
- [Perform operations on the message of channel](https://developers.zoom.us/docs/api/chat/ "operation/PerformMessageOfChannel")
- [Add members to a shared space](https://developers.zoom.us/docs/api/chat/ "operation/addSpaceMembers")
- [List shared spaces](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaces")

### chat:write:admin

Manage Chat Message Info

**Associated APIs:**

- [List custom emojis](https://developers.zoom.us/docs/api/chat/ "operation/listCustomEmojis")
- [Create a shared space](https://developers.zoom.us/docs/api/chat/ "operation/createSpace")
- [Demote shared space administrators to members](https://developers.zoom.us/docs/api/chat/ "operation/demoteSpaceAdmins")
- [Add a custom emoji](https://developers.zoom.us/docs/api/chat/ "operation/addACustomEmoji")
- [List shared spaces](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaces")
- [Promote shared space members to administrators](https://developers.zoom.us/docs/api/chat/ "operation/promoteSpaceMembers")
- [Update shared space settings](https://developers.zoom.us/docs/api/chat/ "operation/updateSharedSpaceSettings")
- [Remove members from a shared space](https://developers.zoom.us/docs/api/chat/ "operation/deleteSpaceMembers")
- [Delete a custom emoji](https://developers.zoom.us/docs/api/chat/ "operation/DeleteCustomEmoji")
- [Add members to a shared space](https://developers.zoom.us/docs/api/chat/ "operation/addSpaceMembers")
- [Get a shared space](https://developers.zoom.us/docs/api/chat/ "operation/getASharedSpace")
- [List shared space channels](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceChannels")
- [Delete a shared space](https://developers.zoom.us/docs/api/chat/ "operation/deleteSpace")
- [List shared space members](https://developers.zoom.us/docs/api/chat/ "operation/listSharedSpaceMembers")
- [Transfer shared space ownership](https://developers.zoom.us/docs/api/chat/ "operation/transferSpaceOwner")

### chat_channel:read

View current user's team chat channels

**Associated APIs:**

- [Get a channel](https://developers.zoom.us/docs/api/chat/ "operation/getUserLevelChannel")
- [List channel members](https://developers.zoom.us/docs/api/chat/ "operation/listChannelMembers")
- [List channel administrators](https://developers.zoom.us/docs/api/chat/ "operation/listChannelAdministrators")
- [List the members of a mention group](https://developers.zoom.us/docs/api/chat/ "operation/listTheMembersOfMentionGroup")
- [Search user's or account's channels](https://developers.zoom.us/docs/api/chat/ "operation/searchChannels")
- [List channel mention groups](https://developers.zoom.us/docs/api/chat/ "operation/getChannelMentionGroup")
- [List user's channels](https://developers.zoom.us/docs/api/chat/ "operation/getChannels")

### chat_channel:read:admin

View all users' team chat channels

**Associated APIs:**

- [List channel activity logs](https://developers.zoom.us/docs/api/chat/ "operation/listChannelActivityLogs")
- [List user's channels](https://developers.zoom.us/docs/api/chat/ "operation/getChannels")
- [List channel members (Groups)](https://developers.zoom.us/docs/api/chat/ "operation/listChannelMembersGroups")
- [Get a channel](https://developers.zoom.us/docs/api/chat/ "operation/getUserLevelChannel")
- [List channel mention groups](https://developers.zoom.us/docs/api/chat/ "operation/getChannelMentionGroup")
- [List channel members](https://developers.zoom.us/docs/api/chat/ "operation/listChannelMembers")
- [List channel administrators](https://developers.zoom.us/docs/api/chat/ "operation/listChannelAdministrators")
- [List account's public channels](https://developers.zoom.us/docs/api/chat/ "operation/getAccountChannels")
- [Search user's or account's channels](https://developers.zoom.us/docs/api/chat/ "operation/searchChannels")
- [Get retention policy of a channel](https://developers.zoom.us/docs/api/chat/ "operation/getChannelRetention")

### chat_channel:read:member

View team chat channels as a member

**Associated APIs:**

- [List the members of a mention group](https://developers.zoom.us/docs/api/chat/ "operation/listTheMembersOfMentionGroup")

### chat_channel:write

View and manage current user's team chat channels

**Associated APIs:**

- [List user's channels](https://developers.zoom.us/docs/api/chat/ "operation/getChannels")
- [Batch demote channel administrators](https://developers.zoom.us/docs/api/chat/ "operation/batchDemoteChannelAdministrators")
- [Leave a channel](https://developers.zoom.us/docs/api/chat/ "operation/leaveChannel")
- [Perform operations on channels](https://developers.zoom.us/docs/api/chat/ "operation/PerformOperationsOnChannels")
- [Join a channel](https://developers.zoom.us/docs/api/chat/ "operation/joinChannel")
- [Search user's or account's channels](https://developers.zoom.us/docs/api/chat/ "operation/searchChannels")
- [Add channel members to a mention group](https://developers.zoom.us/docs/api/chat/ "operation/addAChannelMembersToMentionGroup")
- [Update a channel](https://developers.zoom.us/docs/api/chat/ "operation/updateUserLevelChannel")
- [Delete a channel mention group](https://developers.zoom.us/docs/api/chat/ "operation/deleteAChannelMentionGroup")
- [List channel members](https://developers.zoom.us/docs/api/chat/ "operation/listChannelMembers")
- [Invite channel members](https://developers.zoom.us/docs/api/chat/ "operation/InviteUserLevelChannelMembers")
- [Batch delete channels](https://developers.zoom.us/docs/api/chat/ "operation/batchDeleteChannelsAccountLevel")
- [Update a channel mention group information](https://developers.zoom.us/docs/api/chat/ "operation/updateChannelMentionGroup")
- [Create a channel mention group](https://developers.zoom.us/docs/api/chat/ "operation/createChannelMentionGroup")
- [Promote channel members to administrators](https://developers.zoom.us/docs/api/chat/ "operation/promoteChannelMembersAsAdmin")
- [Batch remove members from a user's channel](https://developers.zoom.us/docs/api/chat/ "operation/batchRemoveUserChannelMembers")
- [Get a channel](https://developers.zoom.us/docs/api/chat/ "operation/getUserLevelChannel")
- [Delete a channel](https://developers.zoom.us/docs/api/chat/ "operation/deleteChannel")
- [Batch remove members from a channel](https://developers.zoom.us/docs/api/chat/ "operation/batchRemoveChannelMembers")
- [Remove a member](https://developers.zoom.us/docs/api/chat/ "operation/removeAUserLevelChannelMember")
- [Create a channel](https://developers.zoom.us/docs/api/chat/ "operation/createChannel")
- [Remove channel mention group members](https://developers.zoom.us/docs/api/chat/ "operation/removeChannelMentionGroupMembers")

### chat_channel:write:admin

View and manage all users' team chat channels

**Associated APIs:**

- [Get a channel](https://developers.zoom.us/docs/api/chat/ "operation/getChannel")
- [Update a channel](https://developers.zoom.us/docs/api/chat/ "operation/updateChannel")
- [Batch remove members from a channel](https://developers.zoom.us/docs/api/chat/ "operation/batchRemoveChannelMembers")
- [Delete a channel](https://developers.zoom.us/docs/api/chat/ "operation/deleteChannel")
- [List channel members](https://developers.zoom.us/docs/api/chat/ "operation/listUserLevelChannelMembers")
- [Get retention policy of a channel](https://developers.zoom.us/docs/api/chat/ "operation/getChannelRetention")
- [Remove a member](https://developers.zoom.us/docs/api/chat/ "operation/removeAChannelMember")
- [List the members of a mention group](https://developers.zoom.us/docs/api/chat/ "operation/listTheMembersOfMentionGroup")
- [Update retention policy of a channel](https://developers.zoom.us/docs/api/chat/ "operation/updateChannelRetention")
- [Create a channel](https://developers.zoom.us/docs/api/chat/ "operation/createChannel")
- [Join a channel](https://developers.zoom.us/docs/api/chat/ "operation/joinChannel")
- [Remove channel mention group members](https://developers.zoom.us/docs/api/chat/ "operation/removeChannelMentionGroupMembers")
- [Search user's or account's channels](https://developers.zoom.us/docs/api/chat/ "operation/searchChannels")
- [Invite channel members (Groups)](https://developers.zoom.us/docs/api/chat/ "operation/inviteChannelMembersGroups")
- [Invite channel members](https://developers.zoom.us/docs/api/chat/ "operation/InviteUserLevelChannelMembers")
- [Batch demote channel administrators](https://developers.zoom.us/docs/api/chat/ "operation/batchDemoteChannelAdministrators")
- [List channel members (Groups)](https://developers.zoom.us/docs/api/chat/ "operation/listChannelMembersGroups")
- [Leave a channel](https://developers.zoom.us/docs/api/chat/ "operation/leaveChannel")
- [Remove a member (group)](https://developers.zoom.us/docs/api/chat/ "operation/removeAMemberGroup")
- [Perform operations on channels](https://developers.zoom.us/docs/api/chat/ "operation/PerformOperationsOnChannels")
- [Add channel members to a mention group](https://developers.zoom.us/docs/api/chat/ "operation/addAChannelMembersToMentionGroup")
- [List user's channels](https://developers.zoom.us/docs/api/chat/ "operation/getChannels")
- [Delete a channel mention group](https://developers.zoom.us/docs/api/chat/ "operation/deleteAChannelMentionGroup")
- [List account's public channels](https://developers.zoom.us/docs/api/chat/ "operation/getAccountChannels")
- [Batch delete channels](https://developers.zoom.us/docs/api/chat/ "operation/batchDeleteChannelsAccountLevel")
- [Update a channel mention group information](https://developers.zoom.us/docs/api/chat/ "operation/updateChannelMentionGroup")
- [Promote channel members to administrators](https://developers.zoom.us/docs/api/chat/ "operation/promoteChannelMembersAsAdmin")
- [Create a channel mention group](https://developers.zoom.us/docs/api/chat/ "operation/createChannelMentionGroup")
- [Batch remove members from a user's channel](https://developers.zoom.us/docs/api/chat/ "operation/batchRemoveUserChannelMembers")

### chat_contact:read

View current user's team chat contact information

**Associated APIs:**

- [Get user's contact details](https://developers.zoom.us/docs/api/chat/ "operation/getUserContact")
- [List user's contacts](https://developers.zoom.us/docs/api/chat/ "operation/getUserContacts")

### chat_contact:write

Send Contact Invitation

**Associated APIs:**

- [Send new contact invitation](https://developers.zoom.us/docs/api/chat/ "operation/sendNewContactInvitation")

### chat_contact:write:admin

Send contact invitation

**Associated APIs:**

- [Send new contact invitation](https://developers.zoom.us/docs/api/chat/ "operation/sendNewContactInvitation")

### chat_event:write

Manage your chat event info

**Associated APIs:**

- [Star or unstar a channel or contact user](https://developers.zoom.us/docs/api/chat/ "operation/starUnstarChannelContact")

### chat_event:write:admin

Manage account's chat event info

**Associated APIs:**

- [Star or unstar a channel or contact user](https://developers.zoom.us/docs/api/chat/ "operation/starUnstarChannelContact")

### chat_history_legal_hold:read:admin

View Chat History Legal Hold Info

**Associated APIs:**

- [List legal hold files by given matter](https://developers.zoom.us/docs/api/chat/ "operation/listLegalHoldFiles")
- [Download legal hold files for given matter](https://developers.zoom.us/docs/api/chat/ "operation/downloadLegalHoldFiles")
- [List legal hold matters](https://developers.zoom.us/docs/api/chat/ "operation/listLegalHoldMatters")

### chat_history_legal_hold:write:admin

Manage Chat History Legal Hold Info

**Associated APIs:**

- [Update legal hold matter](https://developers.zoom.us/docs/api/chat/ "operation/updateLegalHoldMatter")
- [List legal hold files by given matter](https://developers.zoom.us/docs/api/chat/ "operation/listLegalHoldFiles")
- [Download legal hold files for given matter](https://developers.zoom.us/docs/api/chat/ "operation/downloadLegalHoldFiles")
- [List legal hold matters](https://developers.zoom.us/docs/api/chat/ "operation/listLegalHoldMatters")
- [Delete legal hold matters](https://developers.zoom.us/docs/api/chat/ "operation/deleteLegalHoldMatters")
- [Add a legal hold matter](https://developers.zoom.us/docs/api/chat/ "operation/addLegalHoldMatter")

### chat_message:read

View current user's team chat messages

**Associated APIs:**

- [Get a forwarded message](https://developers.zoom.us/docs/api/chat/ "operation/getForwardedMessage")
- [Retrieve a thread](https://developers.zoom.us/docs/api/chat/ "operation/retrieveThread")
- [Get a message](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessage")
- [List reminders](https://developers.zoom.us/docs/api/chat/ "operation/listReminders")
- [List bookmarks](https://developers.zoom.us/docs/api/chat/ "operation/fetchBookmarks")
- [List a user's chat sessions](https://developers.zoom.us/docs/api/chat/ "operation/getChatSessions")
- [List scheduled messages](https://developers.zoom.us/docs/api/chat/ "operation/listScheduledMessages")
- [List user's chat messages](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessages")

### chat_message:read:admin

View all users' team chat messages

**Associated APIs:**

- [Get a message](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessage")
- [Retrieve a thread](https://developers.zoom.us/docs/api/chat/ "operation/retrieveThread")
- [List user's chat messages](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessages")
- [Get a forwarded message](https://developers.zoom.us/docs/api/chat/ "operation/getForwardedMessage")
- [List a user's chat sessions](https://developers.zoom.us/docs/api/chat/ "operation/getChatSessions")

### chat_message:write

View and manage current user's team chat messages

**Associated APIs:**

- [Mark message read or unread](https://developers.zoom.us/docs/api/chat/ "operation/markMessage")
- [Create a reminder message](https://developers.zoom.us/docs/api/chat/ "operation/createReminderForMessage")
- [Send a chat file](https://developers.zoom.us/docs/api/chat/ "operation/sendChatFile")
- [Send a chat message](https://developers.zoom.us/docs/api/chat/ "operation/sendaChatMessage")
- [React to a chat message](https://developers.zoom.us/docs/api/chat/ "operation/reactMessage")
- [Get a message](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessage")
- [List bookmarks](https://developers.zoom.us/docs/api/chat/ "operation/fetchBookmarks")
- [Add or remove a bookmark](https://developers.zoom.us/docs/api/chat/ "operation/addOrRemoveABookmark")
- [Update a message](https://developers.zoom.us/docs/api/chat/ "operation/editMessage")
- [Delete a reminder for a message](https://developers.zoom.us/docs/api/chat/ "operation/deleteReminderForMessage")
- [Delete a scheduled message](https://developers.zoom.us/docs/api/chat/ "operation/deleteScheduleMessage")
- [Delete a message](https://developers.zoom.us/docs/api/chat/ "operation/deleteChatMessage")
- [Upload a chat file](https://developers.zoom.us/docs/api/chat/ "operation/uploadAChatFile")
- [List scheduled messages](https://developers.zoom.us/docs/api/chat/ "operation/listScheduledMessages")
- [List user's chat messages](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessages")
- [Get a forwarded message](https://developers.zoom.us/docs/api/chat/ "operation/getForwardedMessage")

### chat_message:write:admin

View and manage all users' team chat messages

**Associated APIs:**

- [Get a forwarded message](https://developers.zoom.us/docs/api/chat/ "operation/getForwardedMessage")
- [Mark message read or unread](https://developers.zoom.us/docs/api/chat/ "operation/markMessage")
- [React to a chat message](https://developers.zoom.us/docs/api/chat/ "operation/reactMessage")
- [Delete a message](https://developers.zoom.us/docs/api/chat/ "operation/deleteChatMessage")
- [Send a chat message](https://developers.zoom.us/docs/api/chat/ "operation/sendaChatMessage")
- [Update a message](https://developers.zoom.us/docs/api/chat/ "operation/editMessage")
- [Get a message](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessage")
- [Send a chat file](https://developers.zoom.us/docs/api/chat/ "operation/sendChatFile")
- [List user's chat messages](https://developers.zoom.us/docs/api/chat/ "operation/getChatMessages")
- [Upload a chat file](https://developers.zoom.us/docs/api/chat/ "operation/uploadAChatFile")

### chat_migration:read:admin

View information about a chat history migration

**Associated APIs:**

- [Get migrated Zoom user IDs](https://developers.zoom.us/docs/api/chat/ "operation/getMigrationUsersMapping")
- [Get migrated Zoom channel IDs](https://developers.zoom.us/docs/api/chat/ "operation/getMigrationChannelsMapping")

### chat_migration:write:admin

Migrate chat history from another vendor

**Associated APIs:**

- [Migrate channel members](https://developers.zoom.us/docs/api/chat/ "operation/MigrateChannelMembers")
- [Migrate 1:1 conversation or channel operations](https://developers.zoom.us/docs/api/chat/ "operation/Migrate1:1ConversationOrChannelOperations")
- [Migrate a chat channel](https://developers.zoom.us/docs/api/chat/ "operation/MigrateAChatChannel")
- [Migrate chat message reactions](https://developers.zoom.us/docs/api/chat/ "operation/MigrateChatMessageReactions")
- [Migrate chat messages](https://developers.zoom.us/docs/api/chat/ "operation/MigrateChatMessages")

### imchat:bot

Enable Chatbot within Zoom Team Chat Client

**Associated APIs:**

- [Delete a Chatbot message](https://developers.zoom.us/docs/api/chatbot/ "operation/deleteAChatbotMessage")
- [Send Chatbot messages](https://developers.zoom.us/docs/api/chatbot/ "operation/sendChatbot")
- [Link Unfurls](https://developers.zoom.us/docs/api/chatbot/ "operation/unfurlingLink")
- [Edit a Chatbot message](https://developers.zoom.us/docs/api/chatbot/ "operation/editChatbotMessage")

### imchat:read:admin

View all users history and channels

**Associated APIs:**

- [Get chat message reports](https://developers.zoom.us/docs/api/chat/ "operation/reportChatMessages")
- [Get chat sessions reports](https://developers.zoom.us/docs/api/chat/ "operation/reportChatSessions")

### imchat:write

Send a team chat message to a Zoom Team Chat user or channel

**Associated APIs:**

- [Send IM messages](https://developers.zoom.us/docs/api/chat/ "operation/sendimmessages")

## Clips

### clips:read

View your clips information

**Associated APIs:**

- [List clip comments](https://developers.zoom.us/docs/api/clips/ "operation/Listclipcomments")
- [Get collaborators of a clip](https://developers.zoom.us/docs/api/clips/ "operation/GetClipCollaborators")
- [Download a clip](https://developers.zoom.us/docs/api/clips/ "operation/downloadClip")
- [Get a clip](https://developers.zoom.us/docs/api/clips/ "operation/GetClipById")
- [List all clips](https://developers.zoom.us/docs/api/clips/ "operation/GetUserClips")

### clips:read:admin

View your clips information

**Associated APIs:**

- [List clip comments](https://developers.zoom.us/docs/api/clips/ "operation/Listclipcomments")
- [Get collaborators of a clip](https://developers.zoom.us/docs/api/clips/ "operation/GetClipCollaborators")
- [Download a clip](https://developers.zoom.us/docs/api/clips/ "operation/downloadClip")
- [Transfer task status check](https://developers.zoom.us/docs/api/clips/ "operation/Transfertaskstatuscheck")
- [Get a clip](https://developers.zoom.us/docs/api/clips/ "operation/GetClipById")
- [List all clips](https://developers.zoom.us/docs/api/clips/ "operation/GetUserClips")

### clips:write

Manage your clips information

**Associated APIs:**

- [Delete a clip(soft delete)](https://developers.zoom.us/docs/api/clips/ "operation/DeleteClip")
- [Remove the collaborator from a clip](https://developers.zoom.us/docs/api/clips/ "operation/DeleteCollaborator")
- [Initiate and complete the multipart file upload for a clip](https://developers.zoom.us/docs/api/clips/ "operation/InitiateAndCompleteAClipMultipartUpload.")
- [Upload clip multipart files](https://developers.zoom.us/docs/api/clips/ "operation/UploadIqMultipartClipFile")
- [Delete a comment](https://developers.zoom.us/docs/api/clips/ "operation/Deleteacomment")
- [Upload clip file](https://developers.zoom.us/docs/api/clips/ "operation/UploadClipFile")

### clips:write:admin

Manage your clips information

**Associated APIs:**

- [Transfer clips owner](https://developers.zoom.us/docs/api/clips/ "operation/Transferclipsowner")
- [Remove the collaborator from a clip](https://developers.zoom.us/docs/api/clips/ "operation/DeleteCollaborator")
- [Initiate and complete the multipart file upload for a clip](https://developers.zoom.us/docs/api/clips/ "operation/InitiateAndCompleteAClipMultipartUpload.")
- [Upload clip file](https://developers.zoom.us/docs/api/clips/ "operation/UploadClipFile")
- [Delete a clip(soft delete)](https://developers.zoom.us/docs/api/clips/ "operation/DeleteClip")
- [Delete a comment](https://developers.zoom.us/docs/api/clips/ "operation/Deleteacomment")
- [Upload clip multipart files](https://developers.zoom.us/docs/api/clips/ "operation/UploadIqMultipartClipFile")

## Conference Room Connector (CRC)

### apiconnector:master

This scope allows an app to view and manage sub account’s API Connector information

**Associated APIs:**

- [List API Connectors](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetListAPIConnectors")
- [Get an API Connector](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetAPIConnector")
- [Update an API Connector](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateAPIConnector")
- [Create an API Connector](https://developers.zoom.us/docs/api/crc/ma/ "operation/CreateAPIConnector")
- [Update an API Connector's private key](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateAPIConnectorPrivateKey")
- [Get an API Connector's private key](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetanAPIConnector'sprivatekey")
- [Delete an API Connector](https://developers.zoom.us/docs/api/crc/ma/ "operation/DeleteAPIConnector")

### apiconnector:read:admin

This scope allow an app to view all API Connector information

**Associated APIs:**

- [Get an API Connector](https://developers.zoom.us/docs/api/crc/ "operation/GetAPIConnector")
- [List API Connectors](https://developers.zoom.us/docs/api/crc/ "operation/GetListAPIConnectors")
- [Get an API Connector's private key](https://developers.zoom.us/docs/api/crc/ "operation/GetanAPIConnector'sprivatekey")

### apiconnector:write:admin

This scope allow an app to view and manage all API Connector information

**Associated APIs:**

- [Update an API Connector](https://developers.zoom.us/docs/api/crc/ "operation/UpdateAPIConnector")
- [Delete an API Connector](https://developers.zoom.us/docs/api/crc/ "operation/DeleteAPIConnector")
- [Update an API Connector's private key](https://developers.zoom.us/docs/api/crc/ "operation/UpdateAPIConnectorPrivateKey")
- [Create an API Connector](https://developers.zoom.us/docs/api/crc/ "operation/CreateAPIConnector")

### crc:master

View and manage sub account's CRC configuration

**Associated APIs:**

- [Get participant identifier code](https://developers.zoom.us/docs/api/crc/ "operation/get_participant_identifier_code")

### crc:read:admin

View and manage CRC configuration

**Associated APIs:**

- [Get participant identifier code](https://developers.zoom.us/docs/api/crc/ "operation/get_participant_identifier_code")

### crc_account:master

View and manage all sub account's Cisco/Polycom room account setting

**Associated APIs:**

- [Get Cisco/Polycom Room Account Setting](https://developers.zoom.us/docs/api/crc/ma/ "operation/getCiscoPolycomRoomAccountSetting")
- [Update Cisco/Polycom Room Account Setting](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateCiscoPolycomRoomAccountSetting")

### crc_account:read:admin

View Cisco/Polycom rooms account setting

**Associated APIs:**

- [Get Cisco/Polycom Room Account Setting](https://developers.zoom.us/docs/api/crc/ "operation/getCiscoPolycomRoomAccountSetting")

### crc_account:write:admin

View and manage Cisco/Polycom rooms account setting

**Associated APIs:**

- [Update Cisco/Polycom Room Account Setting](https://developers.zoom.us/docs/api/crc/ "operation/UpdateCiscoPolycomRoomAccountSetting")

### crc_rooms:master

View and manage sub account’s managed Cisco and Polycom rooms information

**Associated APIs:**

- [Delete a room template](https://developers.zoom.us/docs/api/crc/ma/ "operation/Deletearoomtemplate")
- [Update a Managed Room](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateaManagedRoom")
- [Update a Room Template](https://developers.zoom.us/docs/api/crc/ma/ "operation/UpdateaRoomTemplate")
- [Create a Managed Room](https://developers.zoom.us/docs/api/crc/ma/ "operation/CreateaManagedRoom")
- [Get a Managed Room](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetaManagedRoom")
- [Get a Room Template](https://developers.zoom.us/docs/api/crc/ma/ "operation/GetaRoomTemplate")
- [List Room Templates](https://developers.zoom.us/docs/api/crc/ma/ "operation/ListRoomTemplates")
- [Delete a managed room](https://developers.zoom.us/docs/api/crc/ma/ "operation/Deleteamanagedroom")
- [List Managed Rooms](https://developers.zoom.us/docs/api/crc/ma/ "operation/ListManagedRooms")
- [Create a Room Template](https://developers.zoom.us/docs/api/crc/ma/ "operation/CreateaRoomTemplate")

### crc_rooms:read:admin

View all managed Cisco and Polycom rooms information

**Associated APIs:**

- [Get a Room Template](https://developers.zoom.us/docs/api/crc/ "operation/GetaRoomTemplate")
- [List Managed Rooms](https://developers.zoom.us/docs/api/crc/ "operation/ListManagedRooms")
- [List Room Templates](https://developers.zoom.us/docs/api/crc/ "operation/ListRoomTemplates")
- [Get a Managed Room](https://developers.zoom.us/docs/api/crc/ "operation/GetaManagedRoom")

### crc_rooms:write:admin

View and manage all managed Cisco and Polycom rooms information

**Associated APIs:**

- [Delete a room template](https://developers.zoom.us/docs/api/crc/ "operation/Deletearoomtemplate")
- [Update a Room Template](https://developers.zoom.us/docs/api/crc/ "operation/UpdateaRoomTemplate")
- [Create a Room Template](https://developers.zoom.us/docs/api/crc/ "operation/CreateaRoomTemplate")
- [Create a Managed Room](https://developers.zoom.us/docs/api/crc/ "operation/CreateaManagedRoom")
- [Delete a managed room](https://developers.zoom.us/docs/api/crc/ "operation/Deleteamanagedroom")
- [Update a Managed Room](https://developers.zoom.us/docs/api/crc/ "operation/UpdateaManagedRoom")

## Contact Center

### contact_center_attachment:read:admin

View your contact center attachment information

**Associated APIs:**

- [Get an engagement's attachments](https://developers.zoom.us/docs/api/contact-center/ "operation/ListAttachments")

### contact_center_flow:write:admin

flow write

**Associated APIs:**

- [Delete a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/DeleteFlow")
- [Edit a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/EditFlow")
- [Publish a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/PublishFlow")
- [Remove flow entry points](https://developers.zoom.us/docs/api/contact-center/ "operation/RemoveFlowEntryPoints")
- [Import a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/ImportFlow")
- [Add flow entry points](https://developers.zoom.us/docs/api/contact-center/ "operation/AddFlowEntryPoints")

### contact_center_messaging:read:admin

Get message

**Associated APIs:**

- [List work item message history](https://developers.zoom.us/docs/api/contact-center/ "operation/getWorkItemMessageHistory")
- [List email message history](https://developers.zoom.us/docs/api/contact-center/ "operation/getEmailMessageHistory")
- [List message history](https://developers.zoom.us/docs/api/contact-center/ "operation/getMessageHistory")

### contact_center_messaging:write:admin

send message

**Associated APIs:**

- [Send a message](https://developers.zoom.us/docs/api/contact-center/ "operation/SendaMessage")

### contact_center_routing_profile:write:admin

Edit agent routing profile.

**Associated APIs:**

- [Update a consumer routing profile's details](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateaconsumerroutingprofile'sdetails")
- [Delete an agent routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteanagentroutingprofile")
- [Create an agent routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Createanagentroutingprofile")
- [Update an agent routing profile's details](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateanagentroutingprofile'sdetails")
- [Delete a consumer routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteaconsumerroutingprofile")
- [Create a consumer routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Createaconsumerroutingprofile")

### contact_center_team:read:admin

View your contact center team information

**Associated APIs:**

- [List teams](https://developers.zoom.us/docs/api/contact-center/ "operation/listTeams")
- [List team's parent teams](https://developers.zoom.us/docs/api/contact-center/ "operation/getTeamParentTeams")
- [Get a team](https://developers.zoom.us/docs/api/contact-center/ "operation/getTeamDetail")
- [List team supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/listTeamSupervisors")
- [List a team's child teams](https://developers.zoom.us/docs/api/contact-center/ "operation/getTeamChildTeams")
- [List team agents](https://developers.zoom.us/docs/api/contact-center/ "operation/listTeamAgents")

### contact_center_team:write:admin

Manage your contact center team information

**Associated APIs:**

- [Create a team](https://developers.zoom.us/docs/api/contact-center/ "operation/CreateTeam")
- [Assign team supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/assignTeamSupervisors")
- [Assign team agents](https://developers.zoom.us/docs/api/contact-center/ "operation/assignTeamAgents")
- [Delete a team](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteTeam")
- [Unassign team agents](https://developers.zoom.us/docs/api/contact-center/ "operation/unassignTeamAgents")
- [Update a team](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateateam")
- [Move a team](https://developers.zoom.us/docs/api/contact-center/ "operation/moveTeam")
- [Unassign team supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/unassignTeamSupervisors")

### contact_center_user_template:read:admin

View all contact center user template’s details.

**Associated APIs:**

- [Get a user template](https://developers.zoom.us/docs/api/contact-center/ "operation/Getanusertemplate")

### contact_center_user_template:write:admin

View and manage all contact center user template's details.

**Associated APIs:**

- [Update a user template](https://developers.zoom.us/docs/api/contact-center/ "operation/updateAUserTemplate")
- [Create a user template](https://developers.zoom.us/docs/api/contact-center/ "operation/createAUserTemplate")
- [Delete a user template](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteAUserTemplate")

## ContactCenter

### contact_center_asset_library:read:admin

View your contact center asset library information

**Associated APIs:**

- [List assets](https://developers.zoom.us/docs/api/contact-center/ "operation/listAssets")
- [List asset categories](https://developers.zoom.us/docs/api/contact-center/ "operation/listAssetCategories")
- [Get an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/getAnAsset")
- [Get an asset category](https://developers.zoom.us/docs/api/contact-center/ "operation/getAnAssetCategory")

### contact_center_asset_library:write:admin

Manage your contact center asset library information

**Associated APIs:**

- [Create an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/createAnAsset")
- [Delete an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteAnAsset")
- [Update an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/updateAnAsset")
- [Delete an asset category](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteAnAssetCategory")
- [Create an asset category](https://developers.zoom.us/docs/api/contact-center/ "operation/createAnAssetCategory")
- [Update an asset category](https://developers.zoom.us/docs/api/contact-center/ "operation/updateAnAssetCategory")
- [Delete asset items](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteassetitems")
- [Duplicate an asset](https://developers.zoom.us/docs/api/contact-center/ "operation/duplicateAnAsset")

### contact_center_contact:read:admin

View address book information

**Associated APIs:**

- [List address books](https://developers.zoom.us/docs/api/contact-center/ "operation/listAddressBooks")
- [Get an address book unit](https://developers.zoom.us/docs/api/contact-center/ "operation/getUnit")
- [List address book units](https://developers.zoom.us/docs/api/contact-center/ "operation/listUnits")
- [List a contact's custom fields](https://developers.zoom.us/docs/api/contact-center/ "operation/ListContactCustomFields")
- [List an address book's custom fields](https://developers.zoom.us/docs/api/contact-center/ "operation/Listaddressbookcustomfields")
- [Get an address book](https://developers.zoom.us/docs/api/contact-center/ "operation/getAddressBook")
- [Get an address book contact](https://developers.zoom.us/docs/api/contact-center/ "operation/getContact")
- [List address book contacts](https://developers.zoom.us/docs/api/contact-center/ "operation/listContacts")
- [Get an address book's custom field](https://developers.zoom.us/docs/api/contact-center/ "operation/Getaaddressbookcustomfield")

### contact_center_contact:write:admin

Update address book information

**Associated APIs:**

- [Update an address book unit](https://developers.zoom.us/docs/api/contact-center/ "operation/updateUnit")
- [Update an address book contact](https://developers.zoom.us/docs/api/contact-center/ "operation/updateContact")
- [Update an address book custom field](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateacustomfield")
- [Create an address book contact](https://developers.zoom.us/docs/api/contact-center/ "operation/createContact")
- [Create an address book unit](https://developers.zoom.us/docs/api/contact-center/ "operation/createUnit")
- [Create an address book custom field](https://developers.zoom.us/docs/api/contact-center/ "operation/Createacustomfield")
- [Delete an address book contact](https://developers.zoom.us/docs/api/contact-center/ "operation/contactDelete")
- [Delete an address book custom field](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteancustomfield")
- [Delete an address book unit](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteUnit")
- [Delete an address book](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteAddressBook")
- [Create an address book](https://developers.zoom.us/docs/api/contact-center/ "operation/createAddressBook")
- [Update an address book](https://developers.zoom.us/docs/api/contact-center/ "operation/updateAddressBook")

### contact_center_disposition:read:admin

View your contact center disposition information

**Associated APIs:**

- [Get a disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/getSet")
- [List disposition sets](https://developers.zoom.us/docs/api/contact-center/ "operation/listSets")
- [Get a disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/getDisposition")
- [List dispositions](https://developers.zoom.us/docs/api/contact-center/ "operation/listDispositions")

### contact_center_disposition:write:admin

Manage your contact center disposition information

**Associated APIs:**

- [Create a disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/createSet")
- [Delete a disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteDisposition")
- [Update a disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/updateDisposition")
- [Delete a disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteSet")
- [Update a disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/updateSet")
- [Create a disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/createDisposition")

### contact_center_engagement:read:admin

View all contact center engagement information

**Associated APIs:**

- [Poll an engagement recording's status](https://developers.zoom.us/docs/api/contact-center/ "operation/EngagementRecordingStatus")
- [Get an engagement's survey](https://developers.zoom.us/docs/api/contact-center/ "operation/getEngagementSurvey")

### contact_center_engagement:write:admin

Manage all contact center engagement information

**Associated APIs:**

- [Control an engagement's recording](https://developers.zoom.us/docs/api/contact-center/ "operation/engagementRecordingControl")
- [Update an engagement](https://developers.zoom.us/docs/api/contact-center/ "operation/updateEngagement")
- [Start an engagement](https://developers.zoom.us/docs/api/contact-center/ "operation/Startworkitemengagement")

### contact_center_flow:read:admin

View all contact center flow information

**Associated APIs:**

- [List the closures' flows](https://developers.zoom.us/docs/api/contact-center/ "operation/listClosureSetFlows")
- [List flows](https://developers.zoom.us/docs/api/contact-center/ "operation/listFlows")
- [Export a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/ExportFlow")
- [List entry points](https://developers.zoom.us/docs/api/contact-center/ "operation/ListentryPoints")
- [List flow's entry points](https://developers.zoom.us/docs/api/contact-center/ "operation/ListFlowEntryPoints")
- [Get a flow](https://developers.zoom.us/docs/api/contact-center/ "operation/getAFlow")
- [List the business hours' flows](https://developers.zoom.us/docs/api/contact-center/ "operation/listBusinessHourFlows")

### contact_center_inbox:read:admin

View all contact center inbox information

**Associated APIs:**

- [List an inbox's messages](https://developers.zoom.us/docs/api/contact-center/ "operation/listInboxMessages")
- [Get an inbox](https://developers.zoom.us/docs/api/contact-center/ "operation/getInbox")
- [List inboxes](https://developers.zoom.us/docs/api/contact-center/ "operation/listInbox")
- [Get inbox email notification list](https://developers.zoom.us/docs/api/contact-center/ "operation/Getinboxemailnotificationlist")
- [List an account's inbox messages](https://developers.zoom.us/docs/api/contact-center/ "operation/listInboxesMessages")

### contact_center_inbox:write:admin

Manage all contact center inbox information

**Associated APIs:**

- [Update an inbox](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxUpdate")
- [Delete an inbox's messages](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxMessagesDelete")
- [Delete inboxes](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxesDelete")
- [Update an inbox email notification](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateaninboxemailnotification")
- [Create an inbox](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxCreate")
- [Delete inbox messages](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxesMessagesDelete")
- [Delete an inbox message](https://developers.zoom.us/docs/api/contact-center/ "operation/inboxMessageDelete")

### contact_center_note:read:admin

View all contact center note information

**Associated APIs:**

- [List notes](https://developers.zoom.us/docs/api/contact-center/ "operation/notes")
- [Get a note](https://developers.zoom.us/docs/api/contact-center/ "operation/getNote")
- [List engagement notes](https://developers.zoom.us/docs/api/contact-center/ "operation/engagementNotes")

### contact_center_note:write

Manage all contact center note information

**Associated APIs:**

- [Update a note](https://developers.zoom.us/docs/api/contact-center/ "operation/noteUpdate")

### contact_center_operating_hours:read:admin

View all contact center operating hours information

**Associated APIs:**

- [List business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/listBusinessHours")
- [Get a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/getAClosureSet")
- [List closures](https://developers.zoom.us/docs/api/contact-center/ "operation/listClosures")
- [Get business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/getABusinessHour")

### contact_center_operating_hours:write:admin

Manage all contact center operating hours information

**Associated APIs:**

- [Create business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/businessHourCreate")
- [Delete business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/businessHourDelete")
- [Update business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/businessHourUpdate")
- [Create a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/closuresSetCreate")
- [Delete a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/closureSetDelete")
- [Update a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/closureSetUpdate")

### contact_center_operation_logs:read:admin

Read permission for Operation logs

**Associated APIs:**

- [List operation logs](https://developers.zoom.us/docs/api/contact-center/ "operation/listOperationLogs")

### contact_center_outbound_campaign:delete:admin

Delete an Outbound Campaign.

**Associated APIs:**

- [Delete an outbound campaign](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteOutboundCampaign")

### contact_center_outbound_campaign:read:admin

View an Outbound Campaign.

**Associated APIs:**

- [List outbound campaigns](https://developers.zoom.us/docs/api/contact-center/ "operation/listOutboundCampaigns")
- [Get an outbound campaign](https://developers.zoom.us/docs/api/contact-center/ "operation/getOutboundCampaign")

### contact_center_outbound_campaign:update:admin

Update an Outbound Campaign

**Associated APIs:**

- [Update an outbound campaign](https://developers.zoom.us/docs/api/contact-center/ "operation/updateOutboundCampaign")

### contact_center_outbound_campaign:write:admin

Create an Outbound Campaign

**Associated APIs:**

- [Update an outbound campaign status](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateanoutboundcampaignstatus")
- [Create an outbound campaign](https://developers.zoom.us/docs/api/contact-center/ "operation/createOutboundCampaign")

### contact_center_outbound_campaign_contactlist:read:admin

Get campaign contact list

**Associated APIs:**

- [Get a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/getCampaignContactList")
- [List campaign contact lists](https://developers.zoom.us/docs/api/contact-center/ "operation/listCampaignContactLists")

### contact_center_outbound_campaign_contactlist:write:admin

Create campaign contact list

**Associated APIs:**

- [Create a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/createCampaignContactList")
- [Update a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/updateCampaignContactList")
- [Remove a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteCampaignContactList")

### contact_center_outbound_campaign_contacts:read:admin

Get campaign contact list contact

**Associated APIs:**

- [Get a campaign contact list's contact](https://developers.zoom.us/docs/api/contact-center/ "operation/getCampaignContactListContact")
- [List campaign contact list contacts](https://developers.zoom.us/docs/api/contact-center/ "operation/listCampaignContactListContacts")

### contact_center_outbound_campaign_contacts:write:admin

Create campaign contact list contact

**Associated APIs:**

- [Create a campaign contact list's contact](https://developers.zoom.us/docs/api/contact-center/ "operation/createCampaignContactListContact")
- [Update contact on a campaign contact list](https://developers.zoom.us/docs/api/contact-center/ "operation/updateCampaignContactListContact")
- [Remove campaign contact list's contact](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteCampaigncontactListContact")

### contact_center_preference:read:admin

View your contact center preference information

**Associated APIs:**

- [List system statuses](https://developers.zoom.us/docs/api/contact-center/ "operation/listSystemStatus")
- [Get a system status](https://developers.zoom.us/docs/api/contact-center/ "operation/getAStatus")

### contact_center_preference:write:admin

Manage your contact center preference information

**Associated APIs:**

- [Update a system status](https://developers.zoom.us/docs/api/contact-center/ "operation/updateSystemStatus")
- [Create a system status](https://developers.zoom.us/docs/api/contact-center/ "operation/createSystemStatus")
- [Delete a system status](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteSystemStatus")

### contact_center_queue:read:admin

View your contact center queue information

**Associated APIs:**

- [List a queue's scheduled callbacks availability](https://developers.zoom.us/docs/api/contact-center/ "operation/Listqueuescheduledcallbacksavailability")
- [List queue templates](https://developers.zoom.us/docs/api/contact-center/ "operation/Listqueuetemplates")
- [List queue disposition sets](https://developers.zoom.us/docs/api/contact-center/ "operation/getQueueDispositionSets")
- [Get a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/getAClosureSet")
- [List queue supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/getQueueSupervisors")
- [List closures](https://developers.zoom.us/docs/api/contact-center/ "operation/listClosures")
- [List queue dispositions](https://developers.zoom.us/docs/api/contact-center/ "operation/getQueueDispositions")
- [List business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/listBusinessHours")
- [List queue agents](https://developers.zoom.us/docs/api/contact-center/ "operation/getQueueAgents")
- [Get inbox access queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listInboxQueues")
- [List the business hours' queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listBusinessHourQueues")
- [Get a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/getAQueue")
- [List the closures' queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listClosureSetQueues")
- [Get a queue's operating hours](https://developers.zoom.us/docs/api/contact-center/ "operation/getAQueueOperatingHours")
- [Get business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/getABusinessHour")
- [List queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listQueues")

### contact_center_queue:write:admin

Manage your contact center queue information

**Associated APIs:**

- [Unassign a queue team](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueTeam")
- [Delete a queue's interrupt menu configuration](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueInterruptMenu")
- [Unassign multiple teams in a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/batchDeleteQueueTeams")
- [Assign queue dispositions](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueDispositions")
- [Batch create queues with a template](https://developers.zoom.us/docs/api/contact-center/ "operation/Batchcreatequeueswithatemplate")
- [Unassign a queue agent](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueAgent")
- [Update a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/queueUpdate")
- [Update a queue's operating hours](https://developers.zoom.us/docs/api/contact-center/ "operation/QueueOperatingHoursUpdate")
- [Create business hours](https://developers.zoom.us/docs/api/contact-center/ "operation/businessHourCreate")
- [Unassign a queue supervisor](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueSupervisor")
- [Batch delete queues](https://developers.zoom.us/docs/api/contact-center/ "operation/Batchdeletequeues")
- [Assign queue teams](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueTeams")
- [Unassign a queue disposition set](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueDispositionSet")
- [Remove inbox access queues](https://developers.zoom.us/docs/api/contact-center/ "operation/unassignInboxQueues")
- [Update a queue's interrupt settings](https://developers.zoom.us/docs/api/contact-center/ "operation/updateQueueInterrupts")
- [Assign inbox access queues](https://developers.zoom.us/docs/api/contact-center/ "operation/assignInboxQueues")
- [Delete an attendee from a scheduled callback event](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteascheduledcallbackforanattendee")
- [Schedule a callback on a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/Scheduleacallbackonaqueue")
- [Unassign a queue disposition](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueDisposition")
- [Update a queue agent](https://developers.zoom.us/docs/api/contact-center/ "operation/updateQueueAgent")
- [Delete a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/queueDelete")
- [Create a closure set](https://developers.zoom.us/docs/api/contact-center/ "operation/closuresSetCreate")
- [Create a queue](https://developers.zoom.us/docs/api/contact-center/ "operation/queueCreate")
- [Assign queue disposition sets](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueDispositionSets")
- [Assign queue agents](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueAgents")
- [Assign a queue menu based interrupt](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueMenuBasedInterrupt")
- [Assign queue supervisors](https://developers.zoom.us/docs/api/contact-center/ "operation/assignQueueSupervisors")

### contact_center_recording:read

View your contact center recording information.

**Associated APIs:**

- [List queue recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listQueueRecordings")
- [List a user's recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listUserRecordings")

### contact_center_recording:read:admin

View all contact center recording information

**Associated APIs:**

- [List recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listRecordings")
- [List a user's recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listUserRecordings")
- [List queue recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listQueueRecordings")
- [List engagement recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/listEngagementRecordings")

### contact_center_recording:write:admin

Manage all contact center recording information

**Associated APIs:**

- [Delete a recording](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteRecording")
- [Delete engagement recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteEngagementRecordings")
- [Delete queue recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteQueueRecordings")
- [Delete a user's recordings](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteUserRecordings")

### contact_center_region:read:admin

View all contact center region information

**Associated APIs:**

- [Get a region](https://developers.zoom.us/docs/api/contact-center/ "operation/GetARegion")
- [List regions](https://developers.zoom.us/docs/api/contact-center/ "operation/ListRegions")
- [List a region's users](https://developers.zoom.us/docs/api/contact-center/ "operation/ListRegion'sUsers")

### contact_center_region:write:admin

Manage all contact center region information

**Associated APIs:**

- [Delete a region](https://developers.zoom.us/docs/api/contact-center/ "operation/DeleteARegion")
- [Update a region](https://developers.zoom.us/docs/api/contact-center/ "operation/UpdateARegion")
- [Create a region](https://developers.zoom.us/docs/api/contact-center/ "operation/CreateARegion")
- [Assign users to a region](https://developers.zoom.us/docs/api/contact-center/ "operation/AssignUsersToARegion")

### contact_center_report:read:admin

View all contact center report information

**Associated APIs:**

- [List historical queue's agents reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listQueueAgentMetric")
- [List agent's status history reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listAgentStatusHistory")
- [Get an engagement's events](https://developers.zoom.us/docs/api/contact-center/ "operation/getEngagementEvents")
- [List historical outbound dialer performance dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricaloutbounddialerperformancedatasetdata")
- [List historical disposition dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricaldispositiondatasetdata")
- [Get an engagement](https://developers.zoom.us/docs/api/contact-center/ "operation/getEngagement")
- [List historical queue reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listHistoricalQueueMetric")
- [List historical engagement dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listengagementdatasetdata")
- [List historical detail reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listHistoricalDetailMetric")
- [List historical queue performance dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalqueueperformancedatasetdata")
- [List historical flow performance dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalflowperformancedatasetdata")
- [List historical agent timecard dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalagenttimecarddatasetdata")
- [List agent leg reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listAgentLegMetric")
- [List agent's time sheet reports](https://developers.zoom.us/docs/api/contact-center/ "operation/listAgentTimeSheet")
- [List historical agent reports by queue](https://developers.zoom.us/docs/api/contact-center/ "operation/listQueueAgentsMetrics")
- [List engagements](https://developers.zoom.us/docs/api/contact-center/ "operation/listEngagements")
- [List historical Zoom Phone to Contact Center call journey data](https://developers.zoom.us/docs/api/contact-center/ "operation/ListhistoricalZoomphonetozcccalljourneydata")
- [List historical engagement log data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalengagementlogs")
- [List historical agent performance dataset data](https://developers.zoom.us/docs/api/contact-center/ "operation/Listhistoricalagentperformancedatasetdata")

### contact_center_role:read:admin

View your contact center role information

**Associated APIs:**

- [Get a role](https://developers.zoom.us/docs/api/contact-center/ "operation/getRole")
- [List users of a role](https://developers.zoom.us/docs/api/contact-center/ "operation/getRoleUsers")
- [List roles](https://developers.zoom.us/docs/api/contact-center/ "operation/listRoles")

### contact_center_role:write:admin

Manage your contact center role information

**Associated APIs:**

- [Delete a role](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteRole")
- [Assign a role](https://developers.zoom.us/docs/api/contact-center/ "operation/assignRoleUsers")
- [Delete role privileges](https://developers.zoom.us/docs/api/contact-center/ "operation/Deleteroleprivileges")
- [Update a role](https://developers.zoom.us/docs/api/contact-center/ "operation/updateRole")
- [Create a role](https://developers.zoom.us/docs/api/contact-center/ "operation/createRole")
- [Unassign a role](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteRoleUser")
- [Duplicate a role](https://developers.zoom.us/docs/api/contact-center/ "operation/Duplicatearole")

### contact_center_routing_profile:read:admin

View routing profile information.

**Associated APIs:**

- [Get a consumer routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/Getaconsumerroutingprofile")
- [List agent routing profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/Listagentroutingprofiles")
- [Get an agent routing profile](https://developers.zoom.us/docs/api/contact-center/ "operation/getAgentRoutingProfile")
- [List consumer routing profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/Listconsumerroutingprofiles")

### contact_center_skill:read:admin

View all contact center skill information

**Associated APIs:**

- [List user's skills](https://developers.zoom.us/docs/api/contact-center/ "operation/ListAUserSkills")
- [Get a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/getSkill")
- [Get a skill category](https://developers.zoom.us/docs/api/contact-center/ "operation/getSkillCategory")
- [List skills](https://developers.zoom.us/docs/api/contact-center/ "operation/listSkills")
- [List skill categories](https://developers.zoom.us/docs/api/contact-center/ "operation/listSkillCategory")

### contact_center_skill:write:admin

Manage all contact center skill information

**Associated APIs:**

- [Update a skill category](https://developers.zoom.us/docs/api/contact-center/ "operation/SkillCategoryUpdate")
- [Create a skill category](https://developers.zoom.us/docs/api/contact-center/ "operation/SkillCategoryCreate")
- [Delete a skill category](https://developers.zoom.us/docs/api/contact-center/ "operation/SkillCategoryDelete")
- [Update a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/skillNameUpdate")
- [Assign user's skills](https://developers.zoom.us/docs/api/contact-center/ "operation/assignSkills")
- [Create a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/skillCreate")
- [Delete a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/skillDelete")
- [Unassign user's skill](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteASkill")

### contact_center_sms:master

View sub account’s SMS log information

**Associated APIs:**

- [List SMS logs](https://developers.zoom.us/docs/api/contact-center/ma/ "operation/listSMS")

### contact_center_sms:read:admin

View all contact center SMS log information

**Associated APIs:**

- [List SMS logs](https://developers.zoom.us/docs/api/contact-center/ "operation/listSMS")

### contact_center_user:read:admin

View all contact center user’s details

**Associated APIs:**

- [List users of a skill](https://developers.zoom.us/docs/api/contact-center/ "operation/listSkillUsers")
- [List user's devices](https://developers.zoom.us/docs/api/contact-center/ "operation/Listuserdevices")
- [List users' profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/users")
- [Get a user's profile](https://developers.zoom.us/docs/api/contact-center/ "operation/userGet")
- [List user's queues](https://developers.zoom.us/docs/api/contact-center/ "operation/listUserQueues")
- [List user templates](https://developers.zoom.us/docs/api/contact-center/ "operation/ListUserTemplates")
- [Get an inbox's users](https://developers.zoom.us/docs/api/contact-center/ "operation/listInboxUsers")

### contact_center_user:write:admin

View and manage all contact center user's details

**Associated APIs:**

- [Update a user's profile](https://developers.zoom.us/docs/api/contact-center/ "operation/userUpdate")
- [Assign inbox access users](https://developers.zoom.us/docs/api/contact-center/ "operation/assignInboxUsers")
- [Batch update user status](https://developers.zoom.us/docs/api/contact-center/ "operation/Batchupdateuserstatus")
- [Unassign inbox access users](https://developers.zoom.us/docs/api/contact-center/ "operation/unassignInboxUsers")
- [Batch delete user profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/batchDeleteUsers")
- [Create a user's profile](https://developers.zoom.us/docs/api/contact-center/ "operation/createUser")
- [Batch create user profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/BatchCreateUsers")
- [Batch update user profiles](https://developers.zoom.us/docs/api/contact-center/ "operation/BatchUpdateUsers")
- [Update a user's status](https://developers.zoom.us/docs/api/contact-center/ "operation/Updateauser'sstatus")
- [Delete a user's profile](https://developers.zoom.us/docs/api/contact-center/ "operation/userDelete")
- [Command control of a user](https://developers.zoom.us/docs/api/contact-center/ "operation/userControl")

### contact_center_variable:read:admin

View all contact center variable information

**Associated APIs:**

- [Get a variable](https://developers.zoom.us/docs/api/contact-center/ "operation/variableGet")
- [Get a variable group](https://developers.zoom.us/docs/api/contact-center/ "operation/getAVariableGroup")
- [List variable groups](https://developers.zoom.us/docs/api/contact-center/ "operation/listVariableGroups")
- [List variables](https://developers.zoom.us/docs/api/contact-center/ "operation/variables")

### contact_center_variable:write:admin

Manage all contact center variable information

**Associated APIs:**

- [Create a variable](https://developers.zoom.us/docs/api/contact-center/ "operation/createVariable")
- [Create a variable group](https://developers.zoom.us/docs/api/contact-center/ "operation/createVariableGroup")
- [Update a variable](https://developers.zoom.us/docs/api/contact-center/ "operation/variableUpdate")
- [Update a variable group](https://developers.zoom.us/docs/api/contact-center/ "operation/updateVariableGroup")
- [Delete a variable](https://developers.zoom.us/docs/api/contact-center/ "operation/variableDelete")
- [Delete a variable group](https://developers.zoom.us/docs/api/contact-center/ "operation/DeleteGroup")

### contact_center_variable_log:read:admin

View variable log information

**Associated APIs:**

- [List variable logs](https://developers.zoom.us/docs/api/contact-center/ "operation/listVariableLogs")
- [Get a variable log](https://developers.zoom.us/docs/api/contact-center/ "operation/getVariableLog")

### contact_center_variable_log:write:admin

Manage variable log information

**Associated APIs:**

- [Delete a variable log](https://developers.zoom.us/docs/api/contact-center/ "operation/deleteVariableLog")

### contact_center_voice_call:master

View sub account’s voice call information

**Associated APIs:**

- [List voice call logs](https://developers.zoom.us/docs/api/contact-center/ma/ "operation/listVoiceCall")

### contact_center_voice_call:read:admin

view voice call information

**Associated APIs:**

- [List voice call logs](https://developers.zoom.us/docs/api/contact-center/ "operation/listVoiceCall")

## Contacts

### contact:read

View current user's contacts

**Associated APIs:**

- [Search company contacts](https://developers.zoom.us/docs/api/chat/ "operation/searchCompanyContacts")

### contact:read:admin

View all users' contacts

**Associated APIs:**

- [Search company contacts](https://developers.zoom.us/docs/api/chat/ "operation/searchCompanyContacts")

## Dashboard

### dashboard:master

View sub account's Dashboard data

**Associated APIs:**

- [Get issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardIssueDetailZoomRoom")
- [List webinars](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinars")
- [Get meeting sharing/recording details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingParticipantShare")
- [Get meeting quality scores](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardQuality")
- [List client meeting satisfaction](https://developers.zoom.us/docs/api/accounts/ma/ "operation/listMeetingSatisfaction")
- [Get CRC port usage](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardCRC")
- [List meeting participants](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingParticipants")
- [Get post meeting feedback](https://developers.zoom.us/docs/api/accounts/ma/ "operation/participantFeedback")
- [List meeting participants QoS Summary](https://developers.zoom.us/docs/api/qss/ma/ "operation/dashboardMeetingParticipantsQOSSummary")
- [Get chat metrics](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardChat")
- [Get webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarParticipantQOS")
- [Get Zoom Rooms details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardZoomRoom")
- [Get webinar sharing/recording details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarParticipantShare")
- [Get zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardClientFeedbackDetail")
- [List the client versions](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getClientVersions")
- [Get webinar details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarDetail")
- [Get webinar participants](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarParticipants")
- [List webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardWebinarParticipantsQOS")
- [List Zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardClientFeedback")
- [List webinar participants QoS Summary](https://developers.zoom.us/docs/api/qss/ma/ "operation/dashboardWebinarParticipantsQOSSummary")
- [List Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardZoomRooms")
- [Get meeting participant QoS](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingParticipantQOS")
- [Get meeting details](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingDetail")
- [Get post webinar feedback](https://developers.zoom.us/docs/api/accounts/ma/ "operation/participantWebinarFeedback")
- [Get top 25 issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardZoomRoomIssue")
- [List meeting participants QoS](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardMeetingParticipantsQOS")
- [Get top 25 Zoom Rooms with issues](https://developers.zoom.us/docs/api/accounts/ma/ "operation/dashboardIssueZoomRoom")

### dashboard:read:admin

View Dashboard data

**Associated APIs:**

- [Get issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardIssueDetailZoomRoom")
- [List webinars](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinars")
- [Get meeting sharing/recording details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipantShare")
- [Get meeting quality scores](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardQuality")
- [Get webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipantQOS")
- [Get chat metrics](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardChat")
- [Get top 25 issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardZoomRoomIssue")
- [Get meeting participant QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipantQOS")
- [List Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardZoomRooms")
- [List meeting participants QoS Summary](https://developers.zoom.us/docs/api/qss/ "operation/dashboardMeetingParticipantsQOSSummary")
- [List meeting participants](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipants")
- [Get CRC port usage](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardCRC")
- [List webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipantsQOS")
- [List Zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardClientFeedback")
- [List webinar participants QoS Summary](https://developers.zoom.us/docs/api/qss/ "operation/dashboardWebinarParticipantsQOSSummary")
- [List the client versions](https://developers.zoom.us/docs/api/accounts/ "operation/getClientVersions")
- [Get webinar details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarDetail")
- [Get webinar participants](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipants")
- [List meetings](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetings")
- [Get post webinar feedback](https://developers.zoom.us/docs/api/accounts/ "operation/participantWebinarFeedback")
- [Get meeting details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingDetail")
- [Get Zoom Rooms details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardZoomRoom")
- [Get webinar sharing/recording details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipantShare")
- [Get zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardClientFeedbackDetail")
- [List meeting participants QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipantsQOS")
- [Get top 25 Zoom Rooms with issues](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardIssueZoomRoom")
- [Get post meeting feedback](https://developers.zoom.us/docs/api/accounts/ "operation/participantFeedback")
- [List client meeting satisfaction](https://developers.zoom.us/docs/api/accounts/ "operation/listMeetingSatisfaction")

### dashboard_crc:read:admin

View all users' usage statistics of CRC

**Associated APIs:**

- [Get CRC port usage](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardCRC")

### dashboard_home:read:admin

View overview of usage statistics for Meetings and Zoom Rooms

**Associated APIs:**

- [Get issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardIssueDetailZoomRoom")
- [Get top 25 Zoom Rooms with issues](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardIssueZoomRoom")
- [List client meeting satisfaction](https://developers.zoom.us/docs/api/accounts/ "operation/listMeetingSatisfaction")
- [List Zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardClientFeedback")
- [Get zoom meetings client feedback](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardClientFeedbackDetail")
- [Get meeting quality scores](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardQuality")
- [List the client versions](https://developers.zoom.us/docs/api/accounts/ "operation/getClientVersions")

### dashboard_im:read:admin

View all users' usage statistics of team chat messages and message types

**Associated APIs:**

- [Get chat metrics](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardChat")

### dashboard_meetings:read:admin

View all users' meetings information on Dashboard

**Associated APIs:**

- [List meeting participants QoS Summary](https://developers.zoom.us/docs/api/qss/ "operation/dashboardMeetingParticipantsQOSSummary")
- [List meeting participants QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipantsQOS")
- [List meeting participants](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipants")
- [Get post meeting feedback](https://developers.zoom.us/docs/api/accounts/ "operation/participantFeedback")
- [Get meeting sharing/recording details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipantShare")
- [List meetings](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetings")
- [Get meeting details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingDetail")
- [Get meeting participant QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardMeetingParticipantQOS")

### dashboard_webinars:read:admin

View all users' webinar information on Dashboard

**Associated APIs:**

- [Get webinar participants](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipants")
- [Get webinar sharing/recording details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipantShare")
- [List webinars](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinars")
- [List webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipantsQOS")
- [Get webinar participant QoS](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarParticipantQOS")
- [Get post webinar feedback](https://developers.zoom.us/docs/api/accounts/ "operation/participantWebinarFeedback")
- [List webinar participants QoS Summary](https://developers.zoom.us/docs/api/qss/ "operation/dashboardWebinarParticipantsQOSSummary")
- [Get webinar details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardWebinarDetail")

### dashboard_zr:read:admin

View all users' Zoom Room usage statistics and information

**Associated APIs:**

- [Get Zoom Rooms details](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardZoomRoom")
- [List Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardZoomRooms")
- [Get top 25 issues of Zoom Rooms](https://developers.zoom.us/docs/api/accounts/ "operation/dashboardZoomRoomIssue")

## Device

### device:read:admin

Manage device

**Associated APIs:**

- [Get Zoom Phone Appliance settings by user ID](https://developers.zoom.us/docs/api/meetings/ "operation/GetZpaDeviceListProfileSettingOfaUser")
- [Get device detail](https://developers.zoom.us/docs/api/meetings/ "operation/getDevice")
- [Get ZPA version info](https://developers.zoom.us/docs/api/meetings/ "operation/GetZpaVersioninfo")
- [Get ZDM group info](https://developers.zoom.us/docs/api/meetings/ "operation/Getzdmgroupinfo")
- [List devices](https://developers.zoom.us/docs/api/meetings/ "operation/listDevices")

### device:write:admin

View and manage device

**Associated APIs:**

- [Get device detail](https://developers.zoom.us/docs/api/meetings/ "operation/getDevice")
- [Assign a device to a user or commonarea](https://developers.zoom.us/docs/api/meetings/ "operation/Assigndevicetoauser/commonarea")
- [List devices](https://developers.zoom.us/docs/api/meetings/ "operation/listDevices")
- [Delete device](https://developers.zoom.us/docs/api/meetings/ "operation/deleteDevice")
- [Add new device](https://developers.zoom.us/docs/api/meetings/ "operation/addDevice")
- [Assign a device to a group](https://developers.zoom.us/docs/api/meetings/ "operation/assginGroup")
- [Change device](https://developers.zoom.us/docs/api/meetings/ "operation/updateDevice")
- [Upgrade ZPA firmware or app](https://developers.zoom.us/docs/api/meetings/ "operation/UpgradeZpas/app")
- [Delete ZPA device by vendor and mac address](https://developers.zoom.us/docs/api/meetings/ "operation/DeleteZpaDeviceByVendorAndMacAddress")
- [Change device association](https://developers.zoom.us/docs/api/meetings/ "operation/changeDeviceAssociation")

## Devices (H323)

### h323:master

View and manage sub account's H.323 devices

**Associated APIs:**

- [Delete a H.323/SIP device](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deviceDelete")
- [Update a H.323/SIP device](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deviceUpdate")
- [List all H.323/SIP devices](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deviceList")
- [Create a H.323/SIP device](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deviceCreate")

### h323:read:admin

View all users' H.323 devices

**Associated APIs:**

- [List all H.323/SIP devices](https://developers.zoom.us/docs/api/meetings/ "operation/deviceList")

### h323:write:admin

View and manage all users' H.323 devices

**Associated APIs:**

- [Update a H.323/SIP device](https://developers.zoom.us/docs/api/meetings/ "operation/deviceUpdate")
- [Delete a H.323/SIP device](https://developers.zoom.us/docs/api/meetings/ "operation/deviceDelete")
- [Create a H.323/SIP device](https://developers.zoom.us/docs/api/meetings/ "operation/deviceCreate")

## Docs

### docs:delete

Delete a file

**Associated APIs:**

- [Delete a file](https://developers.zoom.us/docs/api/canvas/ "operation/DeleteFile")

### docs:delete:admin

Delete a file

**Associated APIs:**

- [Delete a file](https://developers.zoom.us/docs/api/canvas/ "operation/DeleteFile")

### docs:read:admin

Get basic info of the file

**Associated APIs:**

- [List all children of a file](https://developers.zoom.us/docs/api/canvas/ "operation/ListAllChildren")
- [Get metadata of a file](https://developers.zoom.us/docs/api/canvas/ "operation/QueryFileMetadata")

### docs:write:admin

Edit basic info of a file

**Associated APIs:**

- [Create a new file](https://developers.zoom.us/docs/api/canvas/ "operation/CreateDoc")
- [Modify metadata of a file](https://developers.zoom.us/docs/api/canvas/ "operation/ModifyMetadata")

### docs_file_uploads:write

Create a file upload

**Associated APIs:**

- [Create file upload for docs import or attachments](https://developers.zoom.us/docs/api/canvas/ "operation/Uploadfilefordocsimportorattachments")

### docs_file_uploads:write:admin

Create a file upload

**Associated APIs:**

- [Create file upload for docs import or attachments](https://developers.zoom.us/docs/api/canvas/ "operation/Uploadfilefordocsimportorattachments")

### docs_import:read

Get import task status

**Associated APIs:**

- [Get file import status](https://developers.zoom.us/docs/api/canvas/ "operation/Getdocsfileimportstatus")

### docs_import:read:admin

Get import task status

**Associated APIs:**

- [Get file import status](https://developers.zoom.us/docs/api/canvas/ "operation/Getdocsfileimportstatus")

### docs_import:write

Create new file by import

**Associated APIs:**

- [Create a new file by import](https://developers.zoom.us/docs/api/canvas/ "operation/Createanewfilebyimport")

### docs_import:write:admin

Create new file by import

**Associated APIs:**

- [Create a new file by import](https://developers.zoom.us/docs/api/canvas/ "operation/Createanewfilebyimport")

## Group

### group:master

View and manage sub account's groups

**Associated APIs:**

- [Get locked settings](https://developers.zoom.us/docs/api/users/ma/ "operation/getGroupLockSettings")
- [Get a group's webinar registration settings](https://developers.zoom.us/docs/api/users/ma/ "operation/groupSettingsRegistration")
- [Update a group's webinar registration settings](https://developers.zoom.us/docs/api/users/ma/ "operation/groupSettingsRegistrationUpdate")
- [Update locked settings](https://developers.zoom.us/docs/api/users/ma/ "operation/groupLockedSettings")
- [List group members](https://developers.zoom.us/docs/api/users/ma/ "operation/groupMembers")
- [Upload Virtual Background files](https://developers.zoom.us/docs/api/users/ma/ "operation/uploadGroupVB")
- [Delete a group admin](https://developers.zoom.us/docs/api/users/ma/ "operation/groupAdminsDelete")
- [Get a group](https://developers.zoom.us/docs/api/users/ma/ "operation/group")
- [Get a group's settings](https://developers.zoom.us/docs/api/users/ma/ "operation/getGroupSettings")
- [List group channels](https://developers.zoom.us/docs/api/users/ma/ "operation/groupChannels")
- [Update a group member](https://developers.zoom.us/docs/api/users/ma/ "operation/updateAGroupMember")
- [List groups](https://developers.zoom.us/docs/api/users/ma/ "operation/groups")
- [Create a group](https://developers.zoom.us/docs/api/users/ma/ "operation/groupCreate")
- [List group admins](https://developers.zoom.us/docs/api/users/ma/ "operation/groupAdmins")
- [Update a group's settings](https://developers.zoom.us/docs/api/users/ma/ "operation/updateGroupSettings")
- [Add group members](https://developers.zoom.us/docs/api/users/ma/ "operation/groupMembersCreate")
- [Delete Virtual Background files](https://developers.zoom.us/docs/api/users/ma/ "operation/delGroupVB")
- [Add group admins](https://developers.zoom.us/docs/api/users/ma/ "operation/groupAdminsCreate")
- [Delete a group member](https://developers.zoom.us/docs/api/users/ma/ "operation/groupMembersDelete")
- [Delete a group](https://developers.zoom.us/docs/api/users/ma/ "operation/groupDelete")
- [Update a group](https://developers.zoom.us/docs/api/users/ma/ "operation/groupUpdate")

### group:read:admin

View groups

**Associated APIs:**

- [List group members](https://developers.zoom.us/docs/api/users/ "operation/groupMembers")
- [List groups](https://developers.zoom.us/docs/api/users/ "operation/groups")
- [List group admins](https://developers.zoom.us/docs/api/users/ "operation/groupAdmins")
- [Get a group's webinar registration settings](https://developers.zoom.us/docs/api/users/ "operation/groupSettingsRegistration")
- [List group channels](https://developers.zoom.us/docs/api/users/ "operation/groupChannels")
- [Get locked settings](https://developers.zoom.us/docs/api/users/ "operation/getGroupLockSettings")
- [Get a group's settings](https://developers.zoom.us/docs/api/users/ "operation/getGroupSettings")
- [Get a group](https://developers.zoom.us/docs/api/users/ "operation/group")

### group:write:admin

View and manage groups

**Associated APIs:**

- [Get a group](https://developers.zoom.us/docs/api/users/ "operation/group")
- [Update a group](https://developers.zoom.us/docs/api/users/ "operation/groupUpdate")
- [List group members](https://developers.zoom.us/docs/api/users/ "operation/groupMembers")
- [Update a group's webinar registration settings](https://developers.zoom.us/docs/api/users/ "operation/groupSettingsRegistrationUpdate")
- [Add group members](https://developers.zoom.us/docs/api/users/ "operation/groupMembersCreate")
- [Delete a group admin](https://developers.zoom.us/docs/api/users/ "operation/groupAdminsDelete")
- [Get locked settings](https://developers.zoom.us/docs/api/users/ "operation/getGroupLockSettings")
- [List group admins](https://developers.zoom.us/docs/api/users/ "operation/groupAdmins")
- [Create a group](https://developers.zoom.us/docs/api/users/ "operation/groupCreate")
- [Update a group's settings](https://developers.zoom.us/docs/api/users/ "operation/updateGroupSettings")
- [List groups](https://developers.zoom.us/docs/api/users/ "operation/groups")
- [Get a group's settings](https://developers.zoom.us/docs/api/users/ "operation/getGroupSettings")
- [Delete a group](https://developers.zoom.us/docs/api/users/ "operation/groupDelete")
- [Delete Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/delGroupVB")
- [Add group admins](https://developers.zoom.us/docs/api/users/ "operation/groupAdminsCreate")
- [Upload Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/uploadGroupVB")
- [Get a group's webinar registration settings](https://developers.zoom.us/docs/api/users/ "operation/groupSettingsRegistration")
- [Delete a group member](https://developers.zoom.us/docs/api/users/ "operation/groupMembersDelete")
- [List group channels](https://developers.zoom.us/docs/api/users/ "operation/groupChannels")
- [Update a group member](https://developers.zoom.us/docs/api/users/ "operation/updateAGroupMember")
- [Update locked settings](https://developers.zoom.us/docs/api/users/ "operation/groupLockedSettings")

## IM Group

### contact_group:read:admin

View all contact group information

**Associated APIs:**

- [List contact groups](https://developers.zoom.us/docs/api/users/ "operation/contactGroups")
- [List contact group members](https://developers.zoom.us/docs/api/users/ "operation/contactGroupMembers")

### contact_group:write:admin

Manage all contact group information

**Associated APIs:**

- [Add contact group members](https://developers.zoom.us/docs/api/users/ "operation/contactGroupMemberAdd")
- [Remove members in a contact group](https://developers.zoom.us/docs/api/users/ "operation/contactGroupMemberRemove")
- [Get a contact group](https://developers.zoom.us/docs/api/users/ "operation/contactGroup")
- [Update a contact group](https://developers.zoom.us/docs/api/users/ "operation/contactGroupUpdate")
- [Delete a contact group](https://developers.zoom.us/docs/api/users/ "operation/contactGroupDelete")
- [Create a contact group](https://developers.zoom.us/docs/api/users/ "operation/contactGroupCreate")

### imgroup:master

View and manage sub account's Zoom Team Chat Groups

**Associated APIs:**

- [Retrieve an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroup")
- [List IM directory groups](https://developers.zoom.us/docs/api/chat/ "operation/imGroups")
- [Add IM directory group members](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembersCreate")
- [Delete an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupDelete")
- [Update an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupUpdate")
- [Delete IM directory group member](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembersDelete")
- [List IM directory group members](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembers")
- [Create an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupCreate")

### imgroup:read:admin

View Zoom Team Chat Group information

**Associated APIs:**

- [List IM directory group members](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembers")
- [List IM directory groups](https://developers.zoom.us/docs/api/chat/ "operation/imGroups")
- [Retrieve an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroup")

### imgroup:write:admin

View and manage Zoom Team Chat Groups

**Associated APIs:**

- [Delete an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupDelete")
- [Create an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupCreate")
- [Update an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroupUpdate")
- [List IM directory group members](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembers")
- [List IM directory groups](https://developers.zoom.us/docs/api/chat/ "operation/imGroups")
- [Retrieve an IM directory group](https://developers.zoom.us/docs/api/chat/ "operation/imGroup")
- [Add IM directory group members](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembersCreate")
- [Delete IM directory group member](https://developers.zoom.us/docs/api/chat/ "operation/imGroupMembersDelete")

## Integration Healthcare

### clinical_note:read:admin

Read Clinical Notes

### clinical_note:update:admin

Update Clinical Notes

## Mail

### mail:read

Read user’s own mailbox content.

**Associated APIs:**

- [Get the specified attachment for an email](https://developers.zoom.us/docs/api/mail/ "operation/get_email_attachment")
- [List labels in the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_labels_in_mailbox")
- [Get the specified email thread](https://developers.zoom.us/docs/api/mail/ "operation/get_email_thread")
- [Get the mailbox profile](https://developers.zoom.us/docs/api/mail/ "operation/get_mailbox_profile")
- [List email threads from the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_email_threads")
- [Get the specified draft email](https://developers.zoom.us/docs/api/mail/ "operation/get_draft_email")
- [List delegates on the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_mailbox_delegates")
- [Get the specified email](https://developers.zoom.us/docs/api/mail/ "operation/get_email")
- [List history of events for mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_mailbox_history")
- [List email filters](https://developers.zoom.us/docs/api/mail/ "operation/list_email_filters")
- [Get the specified email filter](https://developers.zoom.us/docs/api/mail/ "operation/get_email_filter")
- [Get the specified delegate on the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/get_mailbox_delegate")
- [Get mailbox vacation response setting](https://developers.zoom.us/docs/api/mail/ "operation/get_mail_vacation_response_setting")
- [List emails from draft folder](https://developers.zoom.us/docs/api/mail/ "operation/list_draft_emails")
- [Get the specified label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/get_label_in_mailbox")
- [List emails from the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_emails")

### mail:read:admin

Read all mailboxes' content under the account, and account level settings.

**Associated APIs:**

- [Get the mailbox profile](https://developers.zoom.us/docs/api/mail/ "operation/get_mailbox_profile")
- [Get the specified attachment for an email](https://developers.zoom.us/docs/api/mail/ "operation/get_email_attachment")
- [Get the specified email filter](https://developers.zoom.us/docs/api/mail/ "operation/get_email_filter")
- [Get the specified email](https://developers.zoom.us/docs/api/mail/ "operation/get_email")
- [Get the specified draft email](https://developers.zoom.us/docs/api/mail/ "operation/get_draft_email")
- [Get mailbox vacation response setting](https://developers.zoom.us/docs/api/mail/ "operation/get_mail_vacation_response_setting")
- [Get the specified label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/get_label_in_mailbox")
- [List emails from draft folder](https://developers.zoom.us/docs/api/mail/ "operation/list_draft_emails")
- [Get the specified delegate on the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/get_mailbox_delegate")
- [List emails from the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_emails")
- [List labels in the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_labels_in_mailbox")
- [Get the specified email thread](https://developers.zoom.us/docs/api/mail/ "operation/get_email_thread")
- [List history of events for mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_mailbox_history")
- [List email filters](https://developers.zoom.us/docs/api/mail/ "operation/list_email_filters")
- [List email threads from the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_email_threads")
- [List delegates on the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/list_mailbox_delegates")

### mail:write

Read and write user’s own mailbox content.

**Associated APIs:**

- [Delete an existing email thread](https://developers.zoom.us/docs/api/mail/ "operation/delete_email_thread")
- [Create a new draft email](https://developers.zoom.us/docs/api/mail/ "operation/create_draft_email")
- [Create a new email](https://developers.zoom.us/docs/api/mail/ "operation/create_email")
- [Delete an existing label from mailbox](https://developers.zoom.us/docs/api/mail/ "operation/delete_label_from_mailbox")
- [Grant a new delegate access on the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/grant_mailbox_delegate")
- [Send out a draft email](https://developers.zoom.us/docs/api/mail/ "operation/send_draft_email")
- [Update mailbox vacation response setting](https://developers.zoom.us/docs/api/mail/ "operation/update_mailbox_vacation_response_setting")
- [Batch modify the specified emails](https://developers.zoom.us/docs/api/mail/ "operation/batch_modify_emails")
- [Delete an existing draft email](https://developers.zoom.us/docs/api/mail/ "operation/delete_draft_email")
- [Revoke an existing delegate access from the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/revoke_mailbox_delegate")
- [Update the specified draft email](https://developers.zoom.us/docs/api/mail/ "operation/update_draft_email")
- [Create a new label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/create_label_in_mailbox")
- [Patch the specified label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/patch_label_in_mailbox")
- [Send out an email](https://developers.zoom.us/docs/api/mail/ "operation/send_email")
- [Move the specified thread out of TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/untrash_email_thread")
- [Delete an existing email](https://developers.zoom.us/docs/api/mail/ "operation/delete_email")
- [Move the specified thread to TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/trash_email_thread")
- [Update the specified label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/update_label_in_mailbox")
- [Update the specified email](https://developers.zoom.us/docs/api/mail/ "operation/update_email")
- [Update the specified thread](https://developers.zoom.us/docs/api/mail/ "operation/update_email_thread")
- [Batch delete the specified emails](https://developers.zoom.us/docs/api/mail/ "operation/batch_delete_emails")
- [Move the specified email to TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/trash_email")
- [Move the specified email out of TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/untrash_email")
- [Create an email filter](https://developers.zoom.us/docs/api/mail/ "operation/create_email_filter")
- [Delete the specified email filter](https://developers.zoom.us/docs/api/mail/ "operation/delete_email_filter")

### mail:write:admin

Read and write all mailboxes' content under the account, and account level settings.

**Associated APIs:**

- [Update mailbox vacation response setting](https://developers.zoom.us/docs/api/mail/ "operation/update_mailbox_vacation_response_setting")
- [Delete an existing label from mailbox](https://developers.zoom.us/docs/api/mail/ "operation/delete_label_from_mailbox")
- [Move the specified thread to TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/trash_email_thread")
- [Update the specified thread](https://developers.zoom.us/docs/api/mail/ "operation/update_email_thread")
- [Revoke an existing delegate access from the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/revoke_mailbox_delegate")
- [Move the specified email out of TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/untrash_email")
- [Delete an existing email thread](https://developers.zoom.us/docs/api/mail/ "operation/delete_email_thread")
- [Batch modify the specified emails](https://developers.zoom.us/docs/api/mail/ "operation/batch_modify_emails")
- [Create a new draft email](https://developers.zoom.us/docs/api/mail/ "operation/create_draft_email")
- [Update the specified draft email](https://developers.zoom.us/docs/api/mail/ "operation/update_draft_email")
- [Patch the specified label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/patch_label_in_mailbox")
- [Move the specified email to TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/trash_email")
- [Update the specified label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/update_label_in_mailbox")
- [Delete an existing draft email](https://developers.zoom.us/docs/api/mail/ "operation/delete_draft_email")
- [Send out a draft email](https://developers.zoom.us/docs/api/mail/ "operation/send_draft_email")
- [Update the specified email](https://developers.zoom.us/docs/api/mail/ "operation/update_email")
- [Send out an email](https://developers.zoom.us/docs/api/mail/ "operation/send_email")
- [Create a new email](https://developers.zoom.us/docs/api/mail/ "operation/create_email")
- [Create an email filter](https://developers.zoom.us/docs/api/mail/ "operation/create_email_filter")
- [Move the specified thread out of TRASH folder](https://developers.zoom.us/docs/api/mail/ "operation/untrash_email_thread")
- [Delete an existing email](https://developers.zoom.us/docs/api/mail/ "operation/delete_email")
- [Delete the specified email filter](https://developers.zoom.us/docs/api/mail/ "operation/delete_email_filter")
- [Create a new label in mailbox](https://developers.zoom.us/docs/api/mail/ "operation/create_label_in_mailbox")
- [Grant a new delegate access on the mailbox](https://developers.zoom.us/docs/api/mail/ "operation/grant_mailbox_delegate")
- [Batch delete the specified emails](https://developers.zoom.us/docs/api/mail/ "operation/batch_delete_emails")

## Marketplace

### marketplace_app:master

View and manage sub accounts' marketplace app info

**Associated APIs:**

- [Create apps](https://developers.zoom.us/docs/api/marketplace/ma/ "operation/CreateApps")

### marketplace_app:read

View your marketplace app information

**Associated APIs:**

- [Get information about an app](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppInfo")
- [Get a user's app requests](https://developers.zoom.us/docs/api/marketplace/ "operation/getUserAppRequests")
- [Validate an app manifest](https://developers.zoom.us/docs/api/marketplace/ "operation/validatingManifest")
- [Export an app manifest from an existing app](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppManifest")
- [Get webhook logs](https://developers.zoom.us/docs/api/marketplace/ "operation/getWebhookLogs")

### marketplace_app:read:admin

View marketplace app information for the account

**Associated APIs:**

- [Export an app manifest from an existing app](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppManifest")
- [Get a user's app requests](https://developers.zoom.us/docs/api/marketplace/ "operation/getUserAppRequests")
- [Get an app's user requests](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppUserRequests")
- [Get webhook logs](https://developers.zoom.us/docs/api/marketplace/ "operation/getWebhookLogs")
- [Validate an app manifest](https://developers.zoom.us/docs/api/marketplace/ "operation/validatingManifest")
- [Get information about an app](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppInfo")
- [List apps](https://developers.zoom.us/docs/api/marketplace/ "operation/ListApps")

### marketplace_app:write

Edit marketplace app

**Associated APIs:**

- [Deletes an app](https://developers.zoom.us/docs/api/marketplace/ "operation/deleteApp")
- [Create apps](https://developers.zoom.us/docs/api/marketplace/ "operation/CreateApps")
- [Update an app by manifest](https://developers.zoom.us/docs/api/marketplace/ "operation/updateAppByManifest")

### marketplace_app:write:admin

View and Manage marketplace app information for the account

**Associated APIs:**

- [Enable or disable user app subscription](https://developers.zoom.us/docs/api/marketplace/ "operation/Enable/Disableuserappsubscription")
- [Update app pre approval setting](https://developers.zoom.us/docs/api/marketplace/ "operation/Updateapppreapprovalsetting")
- [Add app allow requests for users](https://developers.zoom.us/docs/api/marketplace/ "operation/AddAppAllowRequestsForUsers")
- [Generate Zoom App Deeplink](https://developers.zoom.us/docs/api/marketplace/ "operation/GenerateZoomAppDeeplink")
- [Update an app by manifest](https://developers.zoom.us/docs/api/marketplace/ "operation/updateAppByManifest")
- [Create apps](https://developers.zoom.us/docs/api/marketplace/ "operation/CreateApps")
- [Update app's request status](https://developers.zoom.us/docs/api/marketplace/ "operation/updateAppRequestStatus")
- [Deletes an app](https://developers.zoom.us/docs/api/marketplace/ "operation/deleteApp")

### marketplace_custom_fields:read

Read custom field values

**Associated APIs:**

- [Get user's custom field values](https://developers.zoom.us/docs/api/marketplace/ "operation/getCustomFieldValues")

### marketplace_custom_fields:read:admin

Read custom field values

**Associated APIs:**

- [Get user's custom field values](https://developers.zoom.us/docs/api/marketplace/ "operation/getCustomFieldValues")

### marketplace_entitlement:read

View entitlements

**Associated APIs:**

- [Get app user entitlements](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppUserEntitlementRequests")
- [Get a user's entitlements](https://developers.zoom.us/docs/api/marketplace/ "operation/getUserEntitlementRequests")

### marketplace_entitlement:read:admin

View entitlements

**Associated APIs:**

- [Get app user entitlements](https://developers.zoom.us/docs/api/marketplace/ "operation/getAppUserEntitlementRequests")
- [Get a user's entitlements](https://developers.zoom.us/docs/api/marketplace/ "operation/getUserEntitlementRequests")

## Meeting

### information_barriers:read:admin

View information barriers

**Associated APIs:**

- [List information Barrier policies](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersList")
- [Get an Information Barrier policy by ID](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersGet")

### information_barriers:read:master

View information barriers

**Associated APIs:**

- [Get an Information Barrier policy by ID](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersGet")
- [List information Barrier policies](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersList")

### information_barriers:write:admin

View and manage information barriers

**Associated APIs:**

- [Remove an Information Barrier policy](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersDelete")
- [Create an Information Barrier policy](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersCreate")
- [Update an Information Barriers policy](https://developers.zoom.us/docs/api/accounts/ "operation/InformationBarriersUpdate")

### information_barriers:write:master

View and manage information barriers

**Associated APIs:**

- [Remove an Information Barrier policy](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersDelete")
- [Create an Information Barrier policy](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersCreate")
- [Update an Information Barriers policy](https://developers.zoom.us/docs/api/accounts/ma/ "operation/InformationBarriersUpdate")

### meeting:master

View and manage sub account's user meetings

**Associated APIs:**

- [List meeting registrants](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrants")
- [List meeting templates](https://developers.zoom.us/docs/api/meetings/ma/ "operation/listMeetingTemplates")
- [Update livestream status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingLiveStreamStatusUpdate")
- [List registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrantsQuestionsGet")
- [Add a meeting registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrantCreate")
- [Create a meeting template from an existing meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingTemplateCreate")
- [List past meeting instances](https://developers.zoom.us/docs/api/meetings/ma/ "operation/pastMeetings")
- [List meetings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetings")
- [Use in-meeting controls](https://developers.zoom.us/docs/api/meetings/ma/ "operation/inMeetingControl")
- [Create a meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingCreate")
- [Get a meeting survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingSurveyGet")
- [Update a meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingUpdate")
- [Update a meeting survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingSurveyUpdate")
- [Delete a meeting registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingregistrantdelete")
- [List meeting polls](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPolls")
- [Create a meeting's invite links](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingInviteLinksCreate")
- [Get livestream details](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getMeetingLiveStreamDetails")
- [Update registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrantQuestionUpdate")
- [Get a meeting registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrantGet")
- [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRegistrantStatus")
- [Get meeting invitation](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingInvitation")
- [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ma/ "operation/addBatchRegistrants")
- [Update a meeting poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPollUpdate")
- [Get a meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meeting")
- [Get a meeting poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPollGet")
- [Delete a meeting survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingSurveyDelete")
- [Delete a meeting poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPollDelete")
- [Delete a meeting](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingDelete")
- [Update meeting status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingStatus")
- [Update a livestream](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingLiveStreamUpdate")
- [Get meeting's token](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingToken")
- [Create a meeting poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingPollCreate")
- [Perform batch poll creation](https://developers.zoom.us/docs/api/meetings/ma/ "operation/createBatchPolls")

### meeting:read

View your meetings

**Associated APIs:**

- [Get livestream details](https://developers.zoom.us/docs/api/meetings/ "operation/getMeetingLiveStreamDetails")
- [List past meeting instances](https://developers.zoom.us/docs/api/meetings/ "operation/pastMeetings")
- [Get a meeting survey](https://developers.zoom.us/docs/api/meetings/ "operation/meetingSurveyGet")
- [Get a meeting registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantGet")
- [List meetings](https://developers.zoom.us/docs/api/meetings/ "operation/meetings")
- [Get a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meeting")
- [List past meeting's poll results](https://developers.zoom.us/docs/api/meetings/ "operation/listPastMeetingPolls")
- [Get past meeting details](https://developers.zoom.us/docs/api/meetings/ "operation/pastMeetingDetails")
- [List past meetings' Q&A](https://developers.zoom.us/docs/api/meetings/ "operation/listPastMeetingQA")
- [List meeting templates](https://developers.zoom.us/docs/api/meetings/ "operation/listMeetingTemplates")
- [Get past meeting participants](https://developers.zoom.us/docs/api/meetings/ "operation/pastMeetingParticipants")
- [List registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantsQuestionsGet")
- [Get meeting invitation](https://developers.zoom.us/docs/api/meetings/ "operation/meetingInvitation")
- [List meeting registrants](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrants")
- [Get a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollGet")
- [List meeting polls](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPolls")
- [List upcoming meetings](https://developers.zoom.us/docs/api/meetings/ "operation/listUpcomingMeeting")
- [Get meeting's token](https://developers.zoom.us/docs/api/meetings/ "operation/meetingToken")

### meeting:read:admin

View all user meetings

**Associated APIs:**

- [Get livestream details](https://developers.zoom.us/docs/api/meetings/ "operation/getMeetingLiveStreamDetails")
- [List past meeting's poll results](https://developers.zoom.us/docs/api/meetings/ "operation/listPastMeetingPolls")
- [List meeting polls](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPolls")
- [Get a meeting survey](https://developers.zoom.us/docs/api/meetings/ "operation/meetingSurveyGet")
- [List past meetings' Q&A](https://developers.zoom.us/docs/api/meetings/ "operation/listPastMeetingQA")
- [List past meeting instances](https://developers.zoom.us/docs/api/meetings/ "operation/pastMeetings")
- [Get past meeting participants](https://developers.zoom.us/docs/api/meetings/ "operation/pastMeetingParticipants")
- [List meetings](https://developers.zoom.us/docs/api/meetings/ "operation/meetings")
- [Get a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meeting")
- [Get past meeting details](https://developers.zoom.us/docs/api/meetings/ "operation/pastMeetingDetails")
- [List meeting templates](https://developers.zoom.us/docs/api/meetings/ "operation/listMeetingTemplates")
- [List meeting registrants](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrants")
- [List upcoming meetings](https://developers.zoom.us/docs/api/meetings/ "operation/listUpcomingMeeting")
- [List registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantsQuestionsGet")
- [Get meeting's token](https://developers.zoom.us/docs/api/meetings/ "operation/meetingToken")
- [Get meeting invitation](https://developers.zoom.us/docs/api/meetings/ "operation/meetingInvitation")
- [Get a meeting registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantGet")
- [Get a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollGet")

### meeting:write

View and manage your meetings

**Associated APIs:**

- [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantStatus")
- [Add a meeting app](https://developers.zoom.us/docs/api/meetings/ "operation/meetingAppAdd")
- [Update livestream status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLiveStreamStatusUpdate")
- [Add a meeting registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantCreate")
- [Delete a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollDelete")
- [Update a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollUpdate")
- [Delete a meeting survey](https://developers.zoom.us/docs/api/meetings/ "operation/meetingSurveyDelete")
- [Delete a meeting registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingregistrantdelete")
- [Delete a live meeting message](https://developers.zoom.us/docs/api/meetings/ "operation/deleteMeetingChatMessageById")
- [Update registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantQuestionUpdate")
- [Create a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollCreate")
- [Perform batch poll creation](https://developers.zoom.us/docs/api/meetings/ "operation/createBatchPolls")
- [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ "operation/addBatchRegistrants")
- [Create a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingCreate")
- [Delete a meeting app](https://developers.zoom.us/docs/api/meetings/ "operation/meetingAppDelete")
- [Update a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingUpdate")
- [Create a meeting's invite links](https://developers.zoom.us/docs/api/meetings/ "operation/meetingInviteLinksCreate")
- [Update a livestream](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLiveStreamUpdate")
- [Update a meeting survey](https://developers.zoom.us/docs/api/meetings/ "operation/meetingSurveyUpdate")
- [Update meeting status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingStatus")
- [Delete a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingDelete")
- [Create a meeting template from an existing meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingTemplateCreate")
- [Use in-meeting controls](https://developers.zoom.us/docs/api/meetings/ "operation/inMeetingControl")
- [Update participant Real-Time Media Streams (RTMS) app status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRTMSStatusUpdate")
- [Update a live meeting message](https://developers.zoom.us/docs/api/meetings/ "operation/updateMeetingChatMessageById")

### meeting:write:admin

View and manage all user meetings

**Associated APIs:**

- [Update a livestream](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLiveStreamUpdate")
- [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ "operation/addBatchRegistrants")
- [Create a meeting template from an existing meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingTemplateCreate")
- [Delete a meeting app](https://developers.zoom.us/docs/api/meetings/ "operation/meetingAppDelete")
- [Create a meeting's invite links](https://developers.zoom.us/docs/api/meetings/ "operation/meetingInviteLinksCreate")
- [Update a meeting survey](https://developers.zoom.us/docs/api/meetings/ "operation/meetingSurveyUpdate")
- [Update meeting status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingStatus")
- [Delete a live meeting message](https://developers.zoom.us/docs/api/meetings/ "operation/deleteMeetingChatMessageById")
- [Update a live meeting message](https://developers.zoom.us/docs/api/meetings/ "operation/updateMeetingChatMessageById")
- [Use in-meeting controls](https://developers.zoom.us/docs/api/meetings/ "operation/inMeetingControl")
- [Update participant Real-Time Media Streams (RTMS) app status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRTMSStatusUpdate")
- [Delete a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingDelete")
- [Create a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollCreate")
- [Delete a meeting survey](https://developers.zoom.us/docs/api/meetings/ "operation/meetingSurveyDelete")
- [Add a meeting app](https://developers.zoom.us/docs/api/meetings/ "operation/meetingAppAdd")
- [Update livestream status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLiveStreamStatusUpdate")
- [Add a meeting registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantCreate")
- [Delete a meeting registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingregistrantdelete")
- [Delete a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollDelete")
- [Perform batch poll creation](https://developers.zoom.us/docs/api/meetings/ "operation/createBatchPolls")
- [Create a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingCreate")
- [Update a meeting](https://developers.zoom.us/docs/api/meetings/ "operation/meetingUpdate")
- [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantStatus")
- [Update a meeting poll](https://developers.zoom.us/docs/api/meetings/ "operation/meetingPollUpdate")
- [Update registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRegistrantQuestionUpdate")

### meeting:write:admin:sip_dialing

Get CRC dial string with passcode

**Associated APIs:**

- [Get a meeting SIP URI with passcode](https://developers.zoom.us/docs/api/meetings/ "operation/getSipDialingWithPasscode")

### meeting:write:sip_dialing

Get CRC dial string with passcode

**Associated APIs:**

- [Get a meeting SIP URI with passcode](https://developers.zoom.us/docs/api/meetings/ "operation/getSipDialingWithPasscode")

### meeting_summary:master

View and manage sub account's user meeting summaries

**Associated APIs:**

- [Get a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Getameetingsummary")
- [List an account's meeting or webinar summaries](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Listmeetingsummaries")
- [Delete a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Deletemeetingorwebinarsummary")

### meeting_summary:read

View your meeting summaries

**Associated APIs:**

- [Get a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ "operation/Getameetingsummary")

### meeting_summary:read:admin

View all user meeting summaries

**Associated APIs:**

- [List an account's meeting or webinar summaries](https://developers.zoom.us/docs/api/meetings/ "operation/Listmeetingsummaries")
- [Get a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ "operation/Getameetingsummary")

### meeting_token:read:admin:live_streaming

View live streaming meeting token information

**Associated APIs:**

- [Get a meeting's join token for live streaming](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLiveStreamingJoinToken")

### meeting_token:read:admin:local_archiving

View local archiving meeting token information

**Associated APIs:**

- [Get a meeting's archive token for local archiving](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLocalArchivingArchiveToken")

### meeting_token:read:admin:local_recording

This scope allows an app to view an account's users' local recording meeting token information

**Associated APIs:**

- [Get a meeting's join token for local recording](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLocalRecordingJoinToken")

### meeting_token:read:live_streaming

View live streaming meeting token information

**Associated APIs:**

- [Get a meeting's join token for live streaming](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLiveStreamingJoinToken")

### meeting_token:read:local_recording

This scope allows an app to view a user's local recording meeting token information

**Associated APIs:**

- [Get a meeting's join token for local recording](https://developers.zoom.us/docs/api/meetings/ "operation/meetingLocalRecordingJoinToken")

## NumberManagement

### number_management_numbers:read:admin

View all phone number detail in "Number Management".

### number_management_numbers:read:master

View and manage sub account's phone number detail in "Number Management".

### number_management_numbers:write:admin

Manage phone number detail in "Number Management".

### number_management_numbers:write:master

Manage sub account's phone number detail in "Number Management".

## PAC

### pac:master

**Associated APIs:**

- [List a user's PAC accounts](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userPACs")

### pac:read

View your audio conference info

**Associated APIs:**

- [List a user's PAC accounts](https://developers.zoom.us/docs/api/meetings/ "operation/userPACs")

### pac:read:admin

View all users' audio conference info

**Associated APIs:**

- [List a user's PAC accounts](https://developers.zoom.us/docs/api/meetings/ "operation/userPACs")

## Phone

### phone:master

View and manage all sub accounts' Zoom Phone information

**Associated APIs:**

- [Delete an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteExtensiontLevelInboundBlockRules")
- [Delete users from a directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteUsersFromDirectory")
- [Get device details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getADevice")
- [Get a list of monitoring groups on an account](https://developers.zoom.us/docs/api/phone/ma/ "operation/listMonitoringGroup")
- [Upload fax file](https://developers.zoom.us/docs/api/phone/ma/ "operation/UploadFaxFiles")
- [Update a user's profile](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUserProfile")
- [Unassign a member](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignMemberFromCallQueue")
- [Add audio items](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAudioItem")
- [Update user policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUserPolicy")
- [Add a Zoom Room to a Zoom Phone](https://developers.zoom.us/docs/api/phone/ma/ "operation/addZoomRoom")
- [Update user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateUserOutboundCallingExceptionRule")
- [Update an emergency address](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateEmergencyAddress")
- [Get call log details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallLogDetails")
- [Update an SLG policy setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSLGPolicySubSetting")
- [List call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCallLogsMetrics")
- [Get an auto receptionist](https://developers.zoom.us/docs/api/phone/ma/ "operation/getAutoReceptionistDetail")
- [Delete a blocked list](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteABlockedList")
- [List auto receptionists](https://developers.zoom.us/docs/api/phone/ma/ "operation/listAutoReceptionists")
- [Assign a phone number to a user](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneNumber")
- [Download a phone recording transcript](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneDownloadRecordingTranscript")
- [Add a policy subsetting to a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/addCQPolicySubSetting")
- [Update account level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAccountOutboundCallingCountriesOrRegions")
- [Add a client code to a call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/addClientCodeToCallHistory")
- [Assign phone numbers to a common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneNumbersToCommonArea")
- [Unassign a calling plan from the common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignCallingPlansFromCommonArea")
- [Get blocked list details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getABlockedList")
- [Remove a member from a private directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeAMemberFromAPrivateDirectory")
- [Add phone numbers for users' customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/addUserOutboundCallerNumbers")
- [Delete a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteACallQueue")
- [List real time location for IP phones](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhoneRealtimelocation")
- [Delete a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteASharedLineGroup")
- [Create a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/createCallQueue")
- [List opt statuses of phone numbers assigned to SMS campaign](https://developers.zoom.us/docs/api/phone/ma/ "operation/getNumberCampaignOptStatus")
- [Update the group call pickup information](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateGCP")
- [Add members to roles](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddRoleMembers")
- [Get common area settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCommonAreaSettings")
- [Sync user's call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/syncUserCallHistory")
- [List setting templates](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSettingTemplates")
- [Get call QoS](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallQoS")
- [List customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSiteCustomizeOutboundCallerNumbers")
- [List users' phone numbers for a customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserCustomizeOutboundCallerNumbers")
- [Get user voicemail details from a call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/getVoicemailDetailsByCallIdOrCallLogId")
- [Get group policy details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetGroupPolicyDetails")
- [Delete an audio item](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteAudioItem")
- [Get user level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetUserOutboundCallingCountriesAndRegions")
- [Update an alert setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAnAlertSetting")
- [Delete a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteADevice")
- [Create a blocked list](https://developers.zoom.us/docs/api/phone/ma/ "operation/addAnumberToBlockedList")
- [Assign an entity to a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/addExtensionsToADevice")
- [Update Recording Status](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateRecordingStatus")
- [Update a user's shared access setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUserSetting")
- [Remove a Zoom Room from a ZP account](https://developers.zoom.us/docs/api/phone/ma/ "operation/RemoveZoomRoom")
- [Get account's call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountCallLogs")
- [Delete an account's inbound blocked statistics](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteAccountLevelInboundBlockedStatistics")
- [Get fax charges usage report](https://developers.zoom.us/docs/api/phone/ma/ "operation/Getfaxchargesusagereport")
- [List phone users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhoneUsers")
- [Update Voicemail Read Status](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateVoicemailReadStatus")
- [Update a shared line group policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSharedLineGroupPolicy")
- [Update a provision template](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateProvisionTemplate")
- [Delete common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCommonAreaOutboundCallingExceptionRule")
- [Delete directory backup routing rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteRoutingRule")
- [Assign numbers to a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneToCallQueue")
- [List call queues](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCallQueues")
- [Add a site setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/addSiteSetting")
- [Add a setting template](https://developers.zoom.us/docs/api/phone/ma/ "operation/addSettingTemplate")
- [Get emergency address details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getEmergencyAddress")
- [List audio items](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListAudioItems")
- [Update an audio item](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAudioItem")
- [Get call queue recordings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallQueueRecordings")
- [List Zoom Rooms without Zoom Phone assignment](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUnassignedZoomRooms")
- [Add peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/addPeeringPhoneNumbers")
- [Apply template to common areas](https://developers.zoom.us/docs/api/phone/ma/ "operation/ApplyTemplatetoCommonAreas")
- [Update phone account settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/updatePhoneSettings")
- [Generate activation codes for common areas](https://developers.zoom.us/docs/api/phone/ma/ "operation/Generateactivationcodesforcommonareas")
- [Update a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateASharedLineGroup")
- [Delete an emergency location](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteLocation")
- [List an extension's inbound block rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListExtensionLevelInboundBlockRules")
- [Remove a calling plan from a Zoom Room](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignCallingPlanFromRoom")
- [Get phone account settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneSetting")
- [List plan information](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhonePlans")
- [Remove members from call pickup group](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeGCPMembers")
- [Update common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateCommonAreaOutboundCallingExceptionRule")
- [Get a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPhoneNumberDetails")
- [Add BYOC phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/addBYOCNumber")
- [Update account policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAccountPolicy")
- [Update Auto Delete Field](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAutoDeleteField")
- [List nomadic emergency services users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserNomadicEmergencyServices")
- [Get alert setting details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAlertSettingDetails")
- [Add members to a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/addMembers")
- [Add an external contact](https://developers.zoom.us/docs/api/phone/ma/ "operation/addExternalContact")
- [Delete a user's call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCallLog")
- [Unassign all phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignAllPhoneNumsAutoReceptionist")
- [Get a Zoom Room under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ma/ "operation/getZoomRoom")
- [Delete site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteSiteOutboundCallingExceptionRule")
- [The list of shared line groups](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSharedLineGroups")
- [Delete an emergency address](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteEmergencyAddress")
- [List activation codes](https://developers.zoom.us/docs/api/phone/ma/ "operation/listActivationCodes")
- [Batch add emergency service locations](https://developers.zoom.us/docs/api/phone/ma/ "operation/batchAddLocations")
- [List phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCRPhoneNumbers")
- [Send fax](https://developers.zoom.us/docs/api/phone/ma/ "operation/SendEFax")
- [List emergency addresses](https://developers.zoom.us/docs/api/phone/ma/ "operation/listEmergencyAddresses")
- [List firmware update rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListFirmwareRules")
- [Get call recordings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPhoneRecordings")
- [Update a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/updatePhoneNumberDetails")
- [Update user level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateUserOutboundCallingCountriesOrRegions")
- [Update a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateADevice")
- [Unassign a member from a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteAMemberSLG")
- [Update an auto receptionist policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAutoReceptionistPolicy")
- [Sync user's call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/syncUserCallLogs")
- [Add an emergency address](https://developers.zoom.us/docs/api/phone/ma/ "operation/addEmergencyAddress")
- [Add a policy setting to a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/addSLGPolicySubSetting")
- [Get account policy details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAccountPolicyDetails")
- [List common areas](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCommonAreas")
- [Delete an external contact](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteAExternalContact")
- [List ported numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPortedNumbers")
- [Unassign members from a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteMembersOfSLG")
- [Get a provision template](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetProvisionTemplate")
- [Get user's recordings](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserRecordings")
- [Delete a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteMonitoringGroup")
- [Update a phone role](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdatePhoneRole")
- [Delete a common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCommonArea")
- [Sync SMS by session ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/smsSessionSync")
- [Add common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddCommonAreaOutboundCallingExceptionRule")
- [Get members of a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/listMembers")
- [Get call details from call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallLogMetricsDetails")
- [Add members to a call queue](https://developers.zoom.us/docs/api/phone/ma/ "operation/addMembersToCallQueue")
- [List blocked lists](https://developers.zoom.us/docs/api/phone/ma/ "operation/listBlockedList")
- [List tracked locations](https://developers.zoom.us/docs/api/phone/ma/ "operation/listTrackedLocations")
- [Update common area pin code](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateCommonAreaPinCode")
- [Get a phone site setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/getSiteSettingForType")
- [Add phone numbers for an account's customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/addOutboundCallerNumbers")
- [List BYOC SIP trunks](https://developers.zoom.us/docs/api/phone/ma/ "operation/listBYOCSIPTrunk")
- [Get SMS session details](https://developers.zoom.us/docs/api/phone/ma/ "operation/smsSessionDetails")
- [Get call queue details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getACallQueue")
- [List users in directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListUsersFromDirectory")
- [Reboot a desk phone](https://developers.zoom.us/docs/api/phone/ma/ "operation/rebootPhoneDevice")
- [Update opt statuses of phone numbers assigned to SMS campaign](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateNumberCampaignOptStatus")
- [Get monitoring group by ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/getMonitoringGroupById")
- [Get user's SMS sessions](https://developers.zoom.us/docs/api/phone/ma/ "operation/userSmsSession")
- [Get SMS/MMS charges usage report](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetSMSChargesUsageReport")
- [Batch update device line key position](https://developers.zoom.us/docs/api/phone/ma/ "operation/batchUpdateDeviceLineKeySetting")
- [Delete a user's shared access setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUserSetting")
- [Unassign an entity from the device](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteExtensionFromADevice")
- [Assign phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneNumbersAutoReceptionist")
- [Update emergency service location](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateLocation")
- [Assign a phone number to SMS campaign](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignCampaignPhoneNumbers")
- [List an account's inbound blocked statistics](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListAccountLevelInboundBlockedStatistics")
- [Update common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateCommonArea")
- [Download a phone voicemail](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneDownloadVoicemailFile")
- [Delete firmware update rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteFirmwareUpdateRule")
- [Get account's SMS sessions](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountSmsSession")
- [Download fax file](https://developers.zoom.us/docs/api/phone/ma/ "operation/Downloadfaxfile")
- [Add directory backup routing rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/addRoutingRule")
- [Get a user's profile settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserSettings")
- [Get ported numbers details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPortedNumbersDetails")
- [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/unAssignPhoneNumCallQueue")
- [Delete a call recording](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCallRecording")
- [Get account voicemails](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountVoiceMails")
- [Add a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/addPhoneDevice")
- [List real time location for users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserRealtimeLocation")
- [Add an audio item for text-to-speech conversion](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAnAudio")
- [Activate phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/activeCRPhoneNumbers")
- [Add a user's shared access setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/addUserSetting")
- [Update peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/updatePeeringPhoneNumbers")
- [Add members to a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/addMembersToSharedLineGroup")
- [Get extension's fax logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/Getuser'sfaxlogs")
- [Update group policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateGroupPolicy")
- [Get operation logs report](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPSOperationLogs")
- [List phone sites](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhoneSites")
- [Unassign phone numbers from common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignPhoneNumbersFromCommonArea")
- [Add a client code to a call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/addClientCodeToCallLog")
- [Get directory backup routing rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/getRoutingRule")
- [Add a call handling setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/addCallHandling")
- [List phone roles](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListPhoneRoles")
- [List billing accounts](https://developers.zoom.us/docs/api/phone/ma/ "operation/listBillingAccount")
- [Get account level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAccountOutboundCallingCountriesAndRegions")
- [Delete account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteAccountOutboundCallingExceptionRule")
- [Delete phone numbers for an account's customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteOutboundCallerNumbers")
- [Delete a phone role](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeletePhoneRole")
- [Post SMS message](https://developers.zoom.us/docs/api/phone/ma/ "operation/postSmsMessage")
- [Delete a voicemail](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteVoicemail")
- [Batch add users](https://developers.zoom.us/docs/api/phone/ma/ "operation/batchAddUsers")
- [Get line key position and settings information](https://developers.zoom.us/docs/api/phone/ma/ "operation/listLineKeySetting")
- [Sync deskphones](https://developers.zoom.us/docs/api/phone/ma/ "operation/syncPhoneDevice")
- [Update an auto receptionist](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAutoReceptionist")
- [Update user's calling plan](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateCallingPlan")
- [List account level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listAccountOutboundCallingExceptionRule")
- [Get role information](https://developers.zoom.us/docs/api/phone/ma/ "operation/getRoleInformation")
- [Update phone site details](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSiteDetails")
- [List emergency service locations](https://developers.zoom.us/docs/api/phone/ma/ "operation/listLocations")
- [List an account's customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCustomizeOutboundCallerNumbers")
- [Delete group call pickup objects](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteGCP")
- [Get voicemail details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getVoicemailDetails")
- [Get emergency service location details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getLocation")
- [Add an emergency service location](https://developers.zoom.us/docs/api/phone/ma/ "operation/addLocation")
- [Update auto receptionist IVR](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAutoReceptionistIVR")
- [Update a user's profile settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUserSettings")
- [Get auto receptionist IVR](https://developers.zoom.us/docs/api/phone/ma/ "operation/getAutoReceptionistIVR")
- [List site level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSiteOutboundCallingExceptionRule")
- [Update a setting template](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSettingTemplate")
- [Get group phone settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getGroupPhoneSettings")
- [Add members to a private directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/addMembersToAPrivateDirectory")
- [List updatable firmwares](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListFirmwares")
- [Add a group call pickup object](https://developers.zoom.us/docs/api/phone/ma/ "operation/addGCP")
- [Download a phone recording](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneDownloadRecordingFile")
- [Get site level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetSiteOutboundCallingCountriesAndRegions")
- [Mark a phone number as blocked for all extensions](https://developers.zoom.us/docs/api/phone/ma/ "operation/MarkPhoneNumberAsBlockedForAllExtensions")
- [Delete a call handling setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCallHandling")
- [List common area level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCommonAreaOutboundCallingExceptionRule")
- [Delete a line key setting.](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteLineKey")
- [List opt statuses of phone numbers assigned to SMS consent](https://developers.zoom.us/docs/api/phone/ma/ "operation/getNumberConsentOptStatus")
- [Create a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/createMonitoringGroup")
- [Remove all monitors or monitored members from a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeMembers")
- [Get setting template details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getSettingTemplate")
- [Delete a non-primary auto receptionist](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteAutoReceptionist")
- [Update a call handling setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateCallHandling")
- [Create a phone site](https://developers.zoom.us/docs/api/phone/ma/ "operation/createPhoneSite")
- [Update common area level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateCommonAreaOutboundCallingCountriesOrRegions")
- [Get User AI Call Summary Detail](https://developers.zoom.us/docs/api/phone/ma/ "operation/getUserAICallSummary")
- [Get common area details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getACommonArea")
- [List directory backup routing rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listRoutingRule")
- [Update the site setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSiteSetting")
- [Delete a site setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteSiteSetting")
- [Delete unassigned phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUnassignedPhoneNumbers")
- [Delete a phone site](https://developers.zoom.us/docs/api/phone/ma/ "operation/deletePhoneSite")
- [List an account's Zoom Phone settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/listZoomPhoneAccountSettings")
- [Get fax log details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetFaxLogDetails")
- [Get a shared line group policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/getSharedLineGroupPolicy")
- [Add customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/addSiteOutboundCallerNumbers")
- [Get a user's profile](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUser")
- [Get call pickup group by ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetGCP")
- [List call queue members](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCallQueueMembers")
- [List call pickup group members](https://developers.zoom.us/docs/api/phone/ma/ "operation/listGCPMembers")
- [Duplicate a phone role](https://developers.zoom.us/docs/api/phone/ma/ "operation/DuplicatePhoneRole")
- [Update a blocked list](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateBlockedList")
- [List members in a role](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListRoleMembers")
- [List group call pickup objects](https://developers.zoom.us/docs/api/phone/ma/ "operation/listGCP")
- [Add a provision template](https://developers.zoom.us/docs/api/phone/ma/ "operation/addProvisionTemplate")
- [Update a policy subsetting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updatePolicy")
- [List carrier peering phone numbers.](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCarrierPeeringPhoneNumbers")
- [Assign calling plan to a user](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignCallingPlan")
- [Remove users' customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUserOutboundCallerNumbers")
- [Delete a user's call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUserCallHistory")
- [List SMS campaigns](https://developers.zoom.us/docs/api/phone/ma/ "operation/listAccountSMSCampaigns")
- [Delete common area setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCommonAreaSetting")
- [Add members to a call pickup group](https://developers.zoom.us/docs/api/phone/ma/ "operation/addGCPMembers")
- [List devices](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPhoneDevices")
- [Update a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateMonitoringGroup")
- [List private directory members](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPrivateDirectoryMembers")
- [List user's SMS sessions in descending order](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetSmsSessions")
- [Remove a phone number from a Zoom Room](https://developers.zoom.us/docs/api/phone/ma/ "operation/UnassignPhoneNumberFromZoomRoom")
- [List shared line appearances](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSharedLineAppearances")
- [Add users to a directory](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddUsersToDirectory")
- [Remove customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteSiteOutboundCallerNumbers")
- [Delete a phone number](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCRPhoneNumber")
- [Add an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAccountLevelInboundBlockRules")
- [Add common area setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddCommonAreaSetting")
- [Remove a member from a monitoring group](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeMember")
- [Delete an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteAccountLevelInboundBlockRules")
- [List alert settings with paging query](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListAlertSettingsWithPagingQuery")
- [Get external contact details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getAExternalContact")
- [Update an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAccountLevelInboundBlockRule")
- [Assign phone numbers to a Zoom Room](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignPhoneNumberToZoomRoom")
- [List past call metrics](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPastCallMetrics")
- [List Smartphones](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListSmartphones")
- [Update external contact](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateExternalContact")
- [Add a common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/addCommonArea")
- [Create a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/createASharedLineGroup")
- [Get an audio item](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAudioItem")
- [List an account's inbound block rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListAccountLevelInboundBlockRules")
- [Add an alert setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAnAlertSetting")
- [Delete user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUserOutboundCallingExceptionRule")
- [Update site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateSiteOutboundCallingExceptionRule")
- [Remove peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deletePeeringPhoneNumbers")
- [Add account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddAccountOutboundCallingExceptionRule")
- [Delete members in a role](https://developers.zoom.us/docs/api/phone/ma/ "operation/DelRoleMembers")
- [Update a call queue's policy subsetting](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateCQPolicySubSetting")
- [Update common area setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateCommonAreaSetting")
- [List user's opt statuses of phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/getUserNumberCampaignOptStatus")
- [Update a Zoom Room under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateZoomRoom")
- [Update multiple users' properties in batch](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateUsersPropertiesInBatch")
- [Update a private directory member](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateAPrivateDirectoryMember")
- [Add users to a directory of a site](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddUsersToDirectoryBySite")
- [Create phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/createCRPhoneNumbers")
- [Update directory backup routing rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateRoutingRule")
- [List SIP groups](https://developers.zoom.us/docs/api/phone/ma/ "operation/listSipGroups")
- [List users permission for location sharing](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserLocationSharingPermission")
- [Get device line keys information](https://developers.zoom.us/docs/api/phone/ma/ "operation/listDeviceLineKeySetting")
- [Update account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateAccountOutboundCallingExceptionRule")
- [Update a site's unassigned phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateSiteForUnassignedPhoneNumbers")
- [List peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPeeringPhoneNumbers")
- [Get call charges usage report](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetCallChargesUsageReport")
- [Add a firmware update rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddFirmwareRule")
- [Update site level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateSiteOutboundCallingCountriesOrRegions")
- [Get user policy details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetUserPolicyDetails")
- [List calling plans](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCallingPlans")
- [Add an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddExtensiontLevelInboundBlockRules")
- [Get firmware update rule information](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetFirmwareRuleDetail")
- [Batch update line key position and settings information](https://developers.zoom.us/docs/api/phone/ma/ "operation/BatchUpdateLineKeySetting")
- [Unassign all members](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignAllMembers")
- [Get user's call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserCallLogs")
- [Update provision template of a device](https://developers.zoom.us/docs/api/phone/ma/ "operation/updateProvisionTemplateToDevice")
- [Get account's fax logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetAccount'sFaxLogs")
- [Delete an alert setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteAnAlertSetting")
- [Unassign user's calling plan](https://developers.zoom.us/docs/api/phone/ma/ "operation/unassignCallingPlan")
- [Get SMS by message ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/smsByMessageId")
- [Delete a policy subsetting](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeletePolicy")
- [Get recording by call ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPhoneRecordingsByCallIdOrCallLogId")
- [List detectable personal location users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserDetectablePersonalLocation")
- [List Zoom Rooms under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ma/ "operation/listZoomRooms")
- [Assign calling plans to a common area](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignCallingPlansToCommonArea")
- [Get common area level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetCommonAreaOutboundCallingCountriesAndRegions")
- [List default emergency address users](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserDefaultEmergencyAddress")
- [List provision templates](https://developers.zoom.us/docs/api/phone/ma/ "operation/listAccountProvisionTemplate")
- [List external contacts](https://developers.zoom.us/docs/api/phone/ma/ "operation/listExternalContacts")
- [Get an SMS campaign](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetSMSCampaign")
- [Delete an SLG policy setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeSLGPolicySubSetting")
- [Add an auto receptionist](https://developers.zoom.us/docs/api/phone/ma/ "operation/addAutoReceptionist")
- [List users in a directory by site](https://developers.zoom.us/docs/api/phone/ma/ "operation/ListUsersFromDirectoryBySite")
- [Get a shared line group](https://developers.zoom.us/docs/api/phone/ma/ "operation/getASharedLineGroup")
- [Get phone site details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getASite")
- [Delete a CQ policy setting](https://developers.zoom.us/docs/api/phone/ma/ "operation/removeCQPolicySubSetting")
- [Assign calling plans to a Zoom Room](https://developers.zoom.us/docs/api/phone/ma/ "operation/assignCallingPlanToRoom")
- [Get call handling settings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallHandling")
- [Add a policy subsetting](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddPolicy")
- [Get billing account details](https://developers.zoom.us/docs/api/phone/ma/ "operation/GetABillingAccount")
- [Delete users from a directory of a site](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeleteUsersFromDirectoryBySite")
- [List user level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ma/ "operation/listUserOutboundCallingExceptionRule")
- [Add site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddSiteOutboundCallingExceptionRule")
- [Get user's voicemails](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserVoiceMails")
- [Update firmware update rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/UpdateFirmwareRule")
- [Delete a provision template](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteProvisionTemplate")
- [Get an auto receptionist policy](https://developers.zoom.us/docs/api/phone/ma/ "operation/getAutoReceptionistsPolicy")
- [Add user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ma/ "operation/AddUserOutboundCallingExceptionRule")

### phone:read

View your phone information

**Associated APIs:**

- [List user's opt statuses of phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/getUserNumberCampaignOptStatus")
- [Download fax file](https://developers.zoom.us/docs/api/phone/ "operation/Downloadfaxfile")
- [Download a phone recording transcript](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingTranscript")
- [Get call element](https://developers.zoom.us/docs/api/phone/ "operation/getCallElement")
- [Get a user's profile settings](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserSettings")
- [Sync user's call logs](https://developers.zoom.us/docs/api/phone/ "operation/syncUserCallLogs")
- [List user's SMS sessions in descending order](https://developers.zoom.us/docs/api/phone/ "operation/GetSmsSessions")
- [List an extension's inbound block rules](https://developers.zoom.us/docs/api/phone/ "operation/ListExtensionLevelInboundBlockRules")
- [Download a phone recording](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingFile")
- [Get user's recordings](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserRecordings")
- [Get device line keys information](https://developers.zoom.us/docs/api/phone/ "operation/listDeviceLineKeySetting")
- [Sync user's call history](https://developers.zoom.us/docs/api/phone/ "operation/syncUserCallHistory")
- [Get user's voicemails](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserVoiceMails")
- [Get User AI Call Summary Detail](https://developers.zoom.us/docs/api/phone/ "operation/getUserAICallSummary")
- [Get extension's fax logs](https://developers.zoom.us/docs/api/phone/ "operation/Getuser'sfaxlogs")
- [Get call history detail](https://developers.zoom.us/docs/api/phone/ "operation/getCallHistoryDetail")
- [List users' phone numbers for a customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/listUserCustomizeOutboundCallerNumbers")
- [Get user voicemail details from a call log](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetailsByCallIdOrCallLogId")
- [List audio items](https://developers.zoom.us/docs/api/phone/ "operation/ListAudioItems")
- [Get user's call logs](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserCallLogs")
- [Sync SMS by session ID](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionSync")
- [Get SMS session details](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionDetails")
- [Get voicemail details](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetails")
- [Get a user's profile](https://developers.zoom.us/docs/api/phone/ "operation/phoneUser")
- [Get call log details](https://developers.zoom.us/docs/api/phone/ "operation/getCallLogDetails")
- [Get line key position and settings information](https://developers.zoom.us/docs/api/phone/ "operation/listLineKeySetting")
- [Get an audio item](https://developers.zoom.us/docs/api/phone/ "operation/GetAudioItem")
- [Get user's SMS sessions](https://developers.zoom.us/docs/api/phone/ "operation/userSmsSession")
- [Get SMS by message ID](https://developers.zoom.us/docs/api/phone/ "operation/smsByMessageId")
- [Download a phone voicemail](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadVoicemailFile")

### phone:read:admin

View all users' phone information

**Associated APIs:**

- [Get directory backup routing rule](https://developers.zoom.us/docs/api/phone/ "operation/getRoutingRule")
- [List emergency addresses](https://developers.zoom.us/docs/api/phone/ "operation/listEmergencyAddresses")
- [Get call history detail](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallHistoryDetail")
- [Get a phone number](https://developers.zoom.us/docs/api/phone/ "operation/getPhoneNumberDetails")
- [Get a provision template](https://developers.zoom.us/docs/api/phone/ "operation/GetProvisionTemplate")
- [Get call charges usage report](https://developers.zoom.us/docs/api/phone/ "operation/GetCallChargesUsageReport")
- [List user's SMS sessions in descending order](https://developers.zoom.us/docs/api/phone/ "operation/GetSmsSessions")
- [Get an audio item](https://developers.zoom.us/docs/api/phone/ "operation/GetAudioItem")
- [List alert settings with paging query](https://developers.zoom.us/docs/api/phone/ "operation/ListAlertSettingsWithPagingQuery")
- [List phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listCRPhoneNumbers")
- [List an account's inbound block rules](https://developers.zoom.us/docs/api/phone/ "operation/ListAccountLevelInboundBlockRules")
- [List phone role targets](https://developers.zoom.us/docs/api/phone/ "operation/ListPhoneRoleTargets")
- [List ported numbers](https://developers.zoom.us/docs/api/phone/ "operation/listPortedNumbers")
- [Get external contact details](https://developers.zoom.us/docs/api/phone/ "operation/getAExternalContact")
- [List firmware update rules](https://developers.zoom.us/docs/api/phone/ "operation/ListFirmwareRules")
- [List default emergency address users](https://developers.zoom.us/docs/api/phone/ "operation/listUserDefaultEmergencyAddress")
- [Get device line keys information](https://developers.zoom.us/docs/api/phone/ "operation/listDeviceLineKeySetting")
- [Get SMS by message ID](https://developers.zoom.us/docs/api/phone/ "operation/smsByMessageId")
- [List common areas](https://developers.zoom.us/docs/api/phone/ "operation/listCommonAreas")
- [Get user's SMS sessions](https://developers.zoom.us/docs/api/phone/ "operation/userSmsSession")
- [Get emergency address details](https://developers.zoom.us/docs/api/phone/ "operation/getEmergencyAddress")
- [List BYOC SIP trunks](https://developers.zoom.us/docs/api/phone/ "operation/listBYOCSIPTrunk")
- [Get call recordings](https://developers.zoom.us/docs/api/phone/ "operation/getPhoneRecordings")
- [List users permission for location sharing](https://developers.zoom.us/docs/api/phone/ "operation/listUserLocationSharingPermission")
- [List past call metrics](https://developers.zoom.us/docs/api/phone/ "operation/listPastCallMetrics")
- [Get account policy details](https://developers.zoom.us/docs/api/phone/ "operation/GetAccountPolicyDetails")
- [Get a shared line group policy](https://developers.zoom.us/docs/api/phone/ "operation/getSharedLineGroupPolicy")
- [Get user's call logs](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserCallLogs")
- [Get a Zoom Room under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ "operation/getZoomRoom")
- [The list of shared line groups](https://developers.zoom.us/docs/api/phone/ "operation/listSharedLineGroups")
- [List user's opt statuses of phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/getUserNumberCampaignOptStatus")
- [Sync user's call logs](https://developers.zoom.us/docs/api/phone/ "operation/syncUserCallLogs")
- [List calling plans](https://developers.zoom.us/docs/api/phone/ "operation/listCallingPlans")
- [List blocked lists](https://developers.zoom.us/docs/api/phone/ "operation/listBlockedList")
- [Get call details from call log](https://developers.zoom.us/docs/api/phone/ "operation/getCallLogMetricsDetails")
- [Get firmware update rule information](https://developers.zoom.us/docs/api/phone/ "operation/GetFirmwareRuleDetail")
- [Get members of a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/listMembers")
- [List users in directory](https://developers.zoom.us/docs/api/phone/ "operation/ListUsersFromDirectory")
- [List peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listPeeringPhoneNumbers")
- [Get SMS/MMS charges usage report](https://developers.zoom.us/docs/api/phone/ "operation/GetSMSChargesUsageReport")
- [Get user's recordings](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserRecordings")
- [List detectable personal location users](https://developers.zoom.us/docs/api/phone/ "operation/listUserDetectablePersonalLocation")
- [Get account's fax logs](https://developers.zoom.us/docs/api/phone/ "operation/GetAccount'sFaxLogs")
- [Get ported numbers details](https://developers.zoom.us/docs/api/phone/ "operation/getPortedNumbersDetails")
- [Get common area settings](https://developers.zoom.us/docs/api/phone/ "operation/getCommonAreaSettings")
- [List SIP groups](https://developers.zoom.us/docs/api/phone/ "operation/listSipGroups")
- [Get recording by call ID](https://developers.zoom.us/docs/api/phone/ "operation/getPhoneRecordingsByCallIdOrCallLogId")
- [Get SMS session details](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionDetails")
- [Get call queue details](https://developers.zoom.us/docs/api/phone/ "operation/getACallQueue")
- [Download a phone recording transcript](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingTranscript")
- [Get an SMS campaign](https://developers.zoom.us/docs/api/phone/ "operation/GetSMSCampaign")
- [List tracked locations](https://developers.zoom.us/docs/api/phone/ "operation/listTrackedLocations")
- [List provision templates](https://developers.zoom.us/docs/api/phone/ "operation/listAccountProvisionTemplate")
- [Get common area level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ "operation/GetCommonAreaOutboundCallingCountriesAndRegions")
- [List Zoom Rooms under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ "operation/listZoomRooms")
- [List an account's inbound blocked statistics](https://developers.zoom.us/docs/api/phone/ "operation/ListAccountLevelInboundBlockedStatistics")
- [List external contacts](https://developers.zoom.us/docs/api/phone/ "operation/listExternalContacts")
- [Get user's voicemails](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserVoiceMails")
- [Get call history](https://developers.zoom.us/docs/api/phone/ "operation/getCallPath")
- [Download a phone voicemail](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadVoicemailFile")
- [List an account's customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listCustomizeOutboundCallerNumbers")
- [Get account voicemails](https://developers.zoom.us/docs/api/phone/ "operation/accountVoiceMails")
- [Get call handling settings](https://developers.zoom.us/docs/api/phone/ "operation/getCallHandling")
- [List real time location for users](https://developers.zoom.us/docs/api/phone/ "operation/listUserRealtimeLocation")
- [Get monitoring group by ID](https://developers.zoom.us/docs/api/phone/ "operation/getMonitoringGroupById")
- [Get account's SMS sessions](https://developers.zoom.us/docs/api/phone/ "operation/accountSmsSession")
- [List user level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ "operation/listUserOutboundCallingExceptionRule")
- [Get an auto receptionist policy](https://developers.zoom.us/docs/api/phone/ "operation/getAutoReceptionistsPolicy")
- [Get billing account details](https://developers.zoom.us/docs/api/phone/ "operation/GetABillingAccount")
- [Download fax file](https://developers.zoom.us/docs/api/phone/ "operation/Downloadfaxfile")
- [List phone sites](https://developers.zoom.us/docs/api/phone/ "operation/listPhoneSites")
- [List users in a directory by site](https://developers.zoom.us/docs/api/phone/ "operation/ListUsersFromDirectoryBySite")
- [Get a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/getASharedLineGroup")
- [Get a user's profile settings](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserSettings")
- [Get a phone site setting](https://developers.zoom.us/docs/api/phone/ "operation/getSiteSettingForType")
- [Get operation logs report](https://developers.zoom.us/docs/api/phone/ "operation/getPSOperationLogs")
- [Get extension's fax logs](https://developers.zoom.us/docs/api/phone/ "operation/Getuser'sfaxlogs")
- [Get role information](https://developers.zoom.us/docs/api/phone/ "operation/getRoleInformation")
- [Get voicemail details](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetails")
- [List setting templates](https://developers.zoom.us/docs/api/phone/ "operation/listSettingTemplates")
- [Get an auto receptionist](https://developers.zoom.us/docs/api/phone/ "operation/getAutoReceptionistDetail")
- [Get call QoS](https://developers.zoom.us/docs/api/phone/ "operation/getCallQoS")
- [List opt statuses of phone numbers assigned to SMS campaign](https://developers.zoom.us/docs/api/phone/ "operation/getNumberCampaignOptStatus")
- [List emergency service locations](https://developers.zoom.us/docs/api/phone/ "operation/listLocations")
- [Get line key position and settings information](https://developers.zoom.us/docs/api/phone/ "operation/listLineKeySetting")
- [List updatable firmwares](https://developers.zoom.us/docs/api/phone/ "operation/ListFirmwares")
- [Get call log details](https://developers.zoom.us/docs/api/phone/ "operation/getCallLogDetails")
- [List account level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ "operation/listAccountOutboundCallingExceptionRule")
- [List real time location for IP phones](https://developers.zoom.us/docs/api/phone/ "operation/listPhoneRealtimelocation")
- [Get blocked list details](https://developers.zoom.us/docs/api/phone/ "operation/getABlockedList")
- [List call logs](https://developers.zoom.us/docs/api/phone/ "operation/listCallLogsMetrics")
- [Get call element](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallElement")
- [Get group phone settings](https://developers.zoom.us/docs/api/phone/ "operation/getGroupPhoneSettings")
- [List auto receptionists](https://developers.zoom.us/docs/api/phone/ "operation/listAutoReceptionists")
- [Get phone site details](https://developers.zoom.us/docs/api/phone/ "operation/getASite")
- [List an extension's inbound block rules](https://developers.zoom.us/docs/api/phone/ "operation/ListExtensionLevelInboundBlockRules")
- [Get a list of monitoring groups on an account](https://developers.zoom.us/docs/api/phone/ "operation/listMonitoringGroup")
- [List phone roles](https://developers.zoom.us/docs/api/phone/ "operation/ListPhoneRoles")
- [Get group policy details](https://developers.zoom.us/docs/api/phone/ "operation/GetGroupPolicyDetails")
- [List call pickup group members](https://developers.zoom.us/docs/api/phone/ "operation/listGCPMembers")
- [List common area level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ "operation/listCommonAreaOutboundCallingExceptionRule")
- [Get common area details](https://developers.zoom.us/docs/api/phone/ "operation/getACommonArea")
- [Download a phone recording](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingFile")
- [Get site level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ "operation/GetSiteOutboundCallingCountriesAndRegions")
- [Get User AI Call Summary Detail](https://developers.zoom.us/docs/api/phone/ "operation/getUserAICallSummary")
- [Get auto receptionist IVR](https://developers.zoom.us/docs/api/phone/ "operation/getAutoReceptionistIVR")
- [Get account level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ "operation/GetAccountOutboundCallingCountriesAndRegions")
- [List billing accounts](https://developers.zoom.us/docs/api/phone/ "operation/listBillingAccount")
- [Get account's call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountCallHistory")
- [List site level outbound calling exception rules](https://developers.zoom.us/docs/api/phone/ "operation/listSiteOutboundCallingExceptionRule")
- [Get fax log details](https://developers.zoom.us/docs/api/phone/ "operation/GetFaxLogDetails")
- [List users' phone numbers for a customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/listUserCustomizeOutboundCallerNumbers")
- [Get setting template details](https://developers.zoom.us/docs/api/phone/ "operation/getSettingTemplate")
- [Get device details](https://developers.zoom.us/docs/api/phone/ "operation/getADevice")
- [List customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listSiteCustomizeOutboundCallerNumbers")
- [Get user level outbound calling countries and regions](https://developers.zoom.us/docs/api/phone/ "operation/GetUserOutboundCallingCountriesAndRegions")
- [Get user voicemail details from a call log](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetailsByCallIdOrCallLogId")
- [List opt statuses of phone numbers assigned to SMS consent](https://developers.zoom.us/docs/api/phone/ "operation/getNumberConsentOptStatus")
- [List directory backup routing rules](https://developers.zoom.us/docs/api/phone/ "operation/listRoutingRule")
- [Get user policy details](https://developers.zoom.us/docs/api/phone/ "operation/GetUserPolicyDetails")
- [List carrier peering phone numbers.](https://developers.zoom.us/docs/api/phone/ "operation/listCarrierPeeringPhoneNumbers")
- [Sync SMS by session ID](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionSync")
- [List members in a role](https://developers.zoom.us/docs/api/phone/ "operation/ListRoleMembers")
- [Sync user's call history](https://developers.zoom.us/docs/api/phone/ "operation/syncUserCallHistory")
- [Get user's call history](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserCallHistory")
- [Get fax charges usage report](https://developers.zoom.us/docs/api/phone/ "operation/Getfaxchargesusagereport")
- [List call queue members](https://developers.zoom.us/docs/api/phone/ "operation/listCallQueueMembers")
- [Get a user's profile](https://developers.zoom.us/docs/api/phone/ "operation/phoneUser")
- [List private directory members](https://developers.zoom.us/docs/api/phone/ "operation/listPrivateDirectoryMembers")
- [List an account's Zoom Phone settings](https://developers.zoom.us/docs/api/phone/ "operation/listZoomPhoneAccountSettings")
- [List audio items](https://developers.zoom.us/docs/api/phone/ "operation/ListAudioItems")
- [List call queue analytics](https://developers.zoom.us/docs/api/phone/ma/ "operation/callqueueanalytics")
- [List call queues](https://developers.zoom.us/docs/api/phone/ "operation/listCallQueues")
- [List group call pickup objects](https://developers.zoom.us/docs/api/phone/ "operation/listGCP")
- [List shared line appearances](https://developers.zoom.us/docs/api/phone/ "operation/listSharedLineAppearances")
- [Get emergency service location details](https://developers.zoom.us/docs/api/phone/ "operation/getLocation")
- [Get call pickup group by ID](https://developers.zoom.us/docs/api/phone/ "operation/GetGCP")
- [List activation codes](https://developers.zoom.us/docs/api/phone/ "operation/listActivationCodes")
- [List phone users](https://developers.zoom.us/docs/api/phone/ "operation/listPhoneUsers")
- [Get call queue recordings](https://developers.zoom.us/docs/api/phone/ "operation/getCallQueueRecordings")
- [List Zoom Rooms without Zoom Phone assignment](https://developers.zoom.us/docs/api/phone/ "operation/listUnassignedZoomRooms")
- [List Smartphones](https://developers.zoom.us/docs/api/phone/ "operation/ListSmartphones")
- [List nomadic emergency services users](https://developers.zoom.us/docs/api/phone/ "operation/listUserNomadicEmergencyServices")
- [Get phone account settings](https://developers.zoom.us/docs/api/phone/ "operation/phoneSetting")
- [List devices](https://developers.zoom.us/docs/api/phone/ "operation/listPhoneDevices")
- [List SMS campaigns](https://developers.zoom.us/docs/api/phone/ "operation/listAccountSMSCampaigns")
- [Get account's call logs](https://developers.zoom.us/docs/api/phone/ "operation/accountCallLogs")
- [List plan information](https://developers.zoom.us/docs/api/phone/ "operation/listPhonePlans")
- [Get alert setting details](https://developers.zoom.us/docs/api/phone/ "operation/GetAlertSettingDetails")

### phone:write

View and manage your phone information

**Associated APIs:**

- [Add an audio item for text-to-speech conversion](https://developers.zoom.us/docs/api/phone/ "operation/AddAnAudio")
- [Update user's calling plan](https://developers.zoom.us/docs/api/phone/ "operation/updateCallingPlan")
- [Unassign user's calling plan](https://developers.zoom.us/docs/api/phone/ "operation/unassignCallingPlan")
- [Delete a line key setting.](https://developers.zoom.us/docs/api/phone/ "operation/DeleteLineKey")
- [Batch update device line key position](https://developers.zoom.us/docs/api/phone/ "operation/batchUpdateDeviceLineKeySetting")
- [Update Voicemail Read Status](https://developers.zoom.us/docs/api/phone/ "operation/updateVoicemailReadStatus")
- [Delete a user's shared access setting](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserSetting")
- [Add audio items](https://developers.zoom.us/docs/api/phone/ "operation/AddAudioItem")
- [Add phone numbers for users' customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/addUserOutboundCallerNumbers")
- [Remove users' customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserOutboundCallerNumbers")
- [Delete a user's call history](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserCallHistory")
- [Update Recording Status](https://developers.zoom.us/docs/api/phone/ "operation/UpdateRecordingStatus")
- [Delete a user's call log](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallLog")
- [Update Auto Delete Field](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAutoDeleteField")
- [Delete an audio item](https://developers.zoom.us/docs/api/phone/ "operation/DeleteAudioItem")
- [Add an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/AddExtensiontLevelInboundBlockRules")
- [Send fax](https://developers.zoom.us/docs/api/phone/ "operation/SendEFax")
- [Add a user's shared access setting](https://developers.zoom.us/docs/api/phone/ "operation/addUserSetting")
- [Post SMS message](https://developers.zoom.us/docs/api/phone/ "operation/postSmsMessage")
- [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ "operation/UnassignPhoneNumber")
- [Delete a call recording](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallRecording")
- [Update a user's shared access setting](https://developers.zoom.us/docs/api/phone/ "operation/updateUserSetting")
- [Delete a voicemail](https://developers.zoom.us/docs/api/phone/ "operation/deleteVoicemail")
- [Update a user's profile settings](https://developers.zoom.us/docs/api/phone/ "operation/updateUserSettings")
- [Upload fax file](https://developers.zoom.us/docs/api/phone/ "operation/UploadFaxFiles")
- [Delete an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/DeleteExtensiontLevelInboundBlockRules")
- [Batch update line key position and settings information](https://developers.zoom.us/docs/api/phone/ "operation/BatchUpdateLineKeySetting")
- [Update an audio item](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAudioItem")
- [Update a user's profile](https://developers.zoom.us/docs/api/phone/ "operation/updateUserProfile")
- [Assign calling plan to a user](https://developers.zoom.us/docs/api/phone/ "operation/assignCallingPlan")
- [Assign a phone number to a user](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumber")

### phone:write:admin

View and manage all users' phone information

**Associated APIs:**

- [Unassign a phone number](https://developers.zoom.us/docs/api/phone/ "operation/UnassignPhoneNumber")
- [Create a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/createASharedLineGroup")
- [Send fax](https://developers.zoom.us/docs/api/phone/ "operation/SendEFax")
- [Update site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateSiteOutboundCallingExceptionRule")
- [Delete an emergency address](https://developers.zoom.us/docs/api/phone/ "operation/deleteEmergencyAddress")
- [Batch add emergency service locations](https://developers.zoom.us/docs/api/phone/ "operation/batchAddLocations")
- [Update site level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ "operation/UpdateSiteOutboundCallingCountriesOrRegions")
- [Delete a phone number](https://developers.zoom.us/docs/api/phone/ "operation/deleteCRPhoneNumber")
- [Update Auto Delete Field](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAutoDeleteField")
- [Remove users' customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserOutboundCallerNumbers")
- [Update a Zoom Room under Zoom Phone license](https://developers.zoom.us/docs/api/phone/ "operation/updateZoomRoom")
- [Delete a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/deleteMonitoringGroup")
- [Delete common area setting](https://developers.zoom.us/docs/api/phone/ "operation/deleteCommonAreaSetting")
- [Generate activation codes for common areas](https://developers.zoom.us/docs/api/phone/ "operation/Generateactivationcodesforcommonareas")
- [Batch update device line key position](https://developers.zoom.us/docs/api/phone/ "operation/batchUpdateDeviceLineKeySetting")
- [Add an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/AddAccountLevelInboundBlockRules")
- [Unassign an entity from the device](https://developers.zoom.us/docs/api/phone/ "operation/deleteExtensionFromADevice")
- [Remove peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deletePeeringPhoneNumbers")
- [Add a setting template](https://developers.zoom.us/docs/api/phone/ "operation/addSettingTemplate")
- [Delete members in a role](https://developers.zoom.us/docs/api/phone/ "operation/DelRoleMembers")
- [Delete a user's shared access setting](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserSetting")
- [Assign calling plans to a Zoom Room](https://developers.zoom.us/docs/api/phone/ "operation/assignCallingPlanToRoom")
- [Batch update line key position and settings information](https://developers.zoom.us/docs/api/phone/ "operation/BatchUpdateLineKeySetting")
- [Add a provision template](https://developers.zoom.us/docs/api/phone/ "operation/addProvisionTemplate")
- [Delete a device](https://developers.zoom.us/docs/api/phone/ "operation/deleteADevice")
- [Remove customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deleteSiteOutboundCallerNumbers")
- [Update an alert setting](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAnAlertSetting")
- [Delete a policy subsetting](https://developers.zoom.us/docs/api/phone/ "operation/DeletePolicy")
- [Delete phone role targets](https://developers.zoom.us/docs/api/phone/ma/ "operation/DeletePhoneRoleTargets")
- [Update opt statuses of phone numbers assigned to SMS campaign](https://developers.zoom.us/docs/api/phone/ "operation/updateNumberCampaignOptStatus")
- [Update a provision template](https://developers.zoom.us/docs/api/phone/ "operation/updateProvisionTemplate")
- [Add BYOC phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/addBYOCNumber")
- [Update the site setting](https://developers.zoom.us/docs/api/phone/ "operation/updateSiteSetting")
- [Add members to a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/addMembers")
- [Add common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/AddCommonAreaOutboundCallingExceptionRule")
- [Update common area level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ "operation/UpdateCommonAreaOutboundCallingCountriesOrRegions")
- [Update Recording Status](https://developers.zoom.us/docs/api/phone/ "operation/UpdateRecordingStatus")
- [Assign phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumbersSLG")
- [Add members to a call pickup group](https://developers.zoom.us/docs/api/phone/ "operation/addGCPMembers")
- [Remove a member from a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/removeMember")
- [Delete an audio item](https://developers.zoom.us/docs/api/phone/ "operation/DeleteAudioItem")
- [Add members to a call queue](https://developers.zoom.us/docs/api/phone/ "operation/addMembersToCallQueue")
- [Delete an emergency location](https://developers.zoom.us/docs/api/phone/ "operation/deleteLocation")
- [Update a setting template](https://developers.zoom.us/docs/api/phone/ "operation/updateSettingTemplate")
- [Add peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/addPeeringPhoneNumbers")
- [Update common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateCommonAreaOutboundCallingExceptionRule")
- [Delete an external contact](https://developers.zoom.us/docs/api/phone/ "operation/deleteAExternalContact")
- [Remove a phone number from a Zoom Room](https://developers.zoom.us/docs/api/phone/ "operation/UnassignPhoneNumberFromZoomRoom")
- [Update user level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ "operation/UpdateUserOutboundCallingCountriesOrRegions")
- [Update Voicemail Read Status](https://developers.zoom.us/docs/api/phone/ "operation/updateVoicemailReadStatus")
- [Create a call queue](https://developers.zoom.us/docs/api/phone/ "operation/createCallQueue")
- [Unassign a member](https://developers.zoom.us/docs/api/phone/ "operation/unassignMemberFromCallQueue")
- [Update user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateUserOutboundCallingExceptionRule")
- [Update a user's profile](https://developers.zoom.us/docs/api/phone/ "operation/updateUserProfile")
- [Create a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/createMonitoringGroup")
- [Add a user's shared access setting](https://developers.zoom.us/docs/api/phone/ "operation/addUserSetting")
- [Delete users from a directory](https://developers.zoom.us/docs/api/phone/ "operation/DeleteUsersFromDirectory")
- [Add members to a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/addMembersToSharedLineGroup")
- [Add a call handling setting](https://developers.zoom.us/docs/api/phone/ "operation/addCallHandling")
- [Delete a voicemail](https://developers.zoom.us/docs/api/phone/ "operation/deleteVoicemail")
- [Update user policy](https://developers.zoom.us/docs/api/phone/ "operation/updateUserPolicy")
- [Unassign a calling plan from the common area](https://developers.zoom.us/docs/api/phone/ "operation/unassignCallingPlansFromCommonArea")
- [Mark a phone number as blocked for all extensions](https://developers.zoom.us/docs/api/phone/ "operation/MarkPhoneNumberAsBlockedForAllExtensions")
- [Update the group call pickup information](https://developers.zoom.us/docs/api/phone/ "operation/updateGCP")
- [Add an audio item for text-to-speech conversion](https://developers.zoom.us/docs/api/phone/ "operation/AddAnAudio")
- [Delete a site setting](https://developers.zoom.us/docs/api/phone/ "operation/deleteSiteSetting")
- [Update a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/updateASharedLineGroup")
- [Update phone account settings](https://developers.zoom.us/docs/api/phone/ "operation/updatePhoneSettings")
- [Update account level outbound calling countries or regions](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAccountOutboundCallingCountriesOrRegions")
- [Update phone site details](https://developers.zoom.us/docs/api/phone/ "operation/updateSiteDetails")
- [Update peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/updatePeeringPhoneNumbers")
- [Delete a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/deleteASharedLineGroup")
- [Update a blocked list](https://developers.zoom.us/docs/api/phone/ "operation/updateBlockedList")
- [Batch add users](https://developers.zoom.us/docs/api/phone/ "operation/batchAddUsers")
- [Add a policy subsetting to a call queue](https://developers.zoom.us/docs/api/phone/ "operation/addCQPolicySubSetting")
- [Update a policy subsetting](https://developers.zoom.us/docs/api/phone/ "operation/updatePolicy")
- [Delete firmware update rule](https://developers.zoom.us/docs/api/phone/ "operation/DeleteFirmwareUpdateRule")
- [Update an audio item](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAudioItem")
- [Reboot a desk phone](https://developers.zoom.us/docs/api/phone/ "operation/rebootPhoneDevice")
- [Add phone numbers for an account's customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/addOutboundCallerNumbers")
- [Delete a call recording](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallRecording")
- [Remove a Zoom Room from a ZP account](https://developers.zoom.us/docs/api/phone/ "operation/RemoveZoomRoom")
- [Activate phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/activeCRPhoneNumbers")
- [Add members to roles](https://developers.zoom.us/docs/api/phone/ "operation/AddRoleMembers")
- [Delete a common area](https://developers.zoom.us/docs/api/phone/ "operation/deleteCommonArea")
- [Add phone role targets](https://developers.zoom.us/docs/api/phone/ "operation/AddPhoneRoleTargets")
- [Add a client code to a call log](https://developers.zoom.us/docs/api/phone/ "operation/addClientCodeToCallLog")
- [Unassign phone numbers from common area](https://developers.zoom.us/docs/api/phone/ "operation/unassignPhoneNumbersFromCommonArea")
- [Update group policy](https://developers.zoom.us/docs/api/phone/ "operation/updateGroupPolicy")
- [Unassign a member from a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/deleteAMemberSLG")
- [Update a phone number](https://developers.zoom.us/docs/api/phone/ "operation/updatePhoneNumberDetails")
- [Add a device](https://developers.zoom.us/docs/api/phone/ "operation/addPhoneDevice")
- [Unassign members from a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/deleteMembersOfSLG")
- [Add audio items](https://developers.zoom.us/docs/api/phone/ "operation/AddAudioItem")
- [Remove a member from a private directory](https://developers.zoom.us/docs/api/phone/ "operation/removeAMemberFromAPrivateDirectory")
- [Delete phone numbers for an account's customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/deleteOutboundCallerNumbers")
- [Assign a phone number to SMS campaign](https://developers.zoom.us/docs/api/phone/ "operation/assignCampaignPhoneNumbers")
- [Add an emergency address](https://developers.zoom.us/docs/api/phone/ "operation/addEmergencyAddress")
- [Add directory backup routing rule](https://developers.zoom.us/docs/api/phone/ "operation/addRoutingRule")
- [Unassign all phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/unassignAPhoneNumCallQueue")
- [Update common area](https://developers.zoom.us/docs/api/phone/ "operation/updateCommonArea")
- [Update account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAccountOutboundCallingExceptionRule")
- [Delete site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteSiteOutboundCallingExceptionRule")
- [Update a site's unassigned phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/updateSiteForUnassignedPhoneNumbers")
- [Update an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAccountLevelInboundBlockRule")
- [Delete a user's call log](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallLog")
- [Delete a provision template](https://developers.zoom.us/docs/api/phone/ "operation/deleteProvisionTemplate")
- [Update directory backup routing rule](https://developers.zoom.us/docs/api/phone/ "operation/updateRoutingRule")
- [Add account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/AddAccountOutboundCallingExceptionRule")
- [Add an external contact](https://developers.zoom.us/docs/api/phone/ "operation/addExternalContact")
- [Update an auto receptionist policy](https://developers.zoom.us/docs/api/phone/ "operation/updateAutoReceptionistPolicy")
- [Create phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/createCRPhoneNumbers")
- [Assign numbers to a call queue](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneToCallQueue")
- [Update a shared line group policy](https://developers.zoom.us/docs/api/phone/ "operation/updateSharedLineGroupPolicy")
- [Add a policy setting to a shared line group](https://developers.zoom.us/docs/api/phone/ "operation/addSLGPolicySubSetting")
- [Update emergency service location](https://developers.zoom.us/docs/api/phone/ "operation/updateLocation")
- [Add a common area](https://developers.zoom.us/docs/api/phone/ "operation/addCommonArea")
- [Unassign user's calling plan](https://developers.zoom.us/docs/api/phone/ "operation/unassignCallingPlan")
- [Assign calling plan to a user](https://developers.zoom.us/docs/api/phone/ "operation/assignCallingPlan")
- [Update a user's shared access setting](https://developers.zoom.us/docs/api/phone/ "operation/updateUserSetting")
- [Delete an account's inbound blocked statistics](https://developers.zoom.us/docs/api/phone/ "operation/DeleteAccountLevelInboundBlockedStatistics")
- [Assign an entity to a device](https://developers.zoom.us/docs/api/phone/ "operation/addExtensionsToADevice")
- [Create a blocked list](https://developers.zoom.us/docs/api/phone/ "operation/addAnumberToBlockedList")
- [Update a phone role](https://developers.zoom.us/docs/api/phone/ "operation/UpdatePhoneRole")
- [Delete a phone site](https://developers.zoom.us/docs/api/phone/ "operation/deletePhoneSite")
- [Delete an alert setting](https://developers.zoom.us/docs/api/phone/ "operation/DeleteAnAlertSetting")
- [Add customized outbound caller ID phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/addSiteOutboundCallerNumbers")
- [Delete an account's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/DeleteAccountLevelInboundBlockRules")
- [Update a call handling setting](https://developers.zoom.us/docs/api/phone/ "operation/updateCallHandling")
- [Create a phone site](https://developers.zoom.us/docs/api/phone/ "operation/createPhoneSite")
- [Remove all monitors or monitored members from a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/removeMembers")
- [Remove members from call pickup group](https://developers.zoom.us/docs/api/phone/ "operation/removeGCPMembers")
- [Update a device](https://developers.zoom.us/docs/api/phone/ "operation/updateADevice")
- [Add a client code to a call history](https://developers.zoom.us/docs/api/phone/ "operation/addClientCodeToCallHistory")
- [Update common area pin code](https://developers.zoom.us/docs/api/phone/ "operation/UpdateCommonAreaPinCode")
- [Add an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/AddExtensiontLevelInboundBlockRules")
- [Add common area setting](https://developers.zoom.us/docs/api/phone/ "operation/AddCommonAreaSetting")
- [Add a site setting](https://developers.zoom.us/docs/api/phone/ "operation/addSiteSetting")
- [Add users to a directory](https://developers.zoom.us/docs/api/phone/ "operation/AddUsersToDirectory")
- [Remove a calling plan from a Zoom Room](https://developers.zoom.us/docs/api/phone/ "operation/unassignCallingPlanFromRoom")
- [Update multiple users' properties in batch](https://developers.zoom.us/docs/api/phone/ "operation/updateUsersPropertiesInBatch")
- [Update a monitoring group](https://developers.zoom.us/docs/api/phone/ "operation/updateMonitoringGroup")
- [Delete a blocked list](https://developers.zoom.us/docs/api/phone/ "operation/deleteABlockedList")
- [Add an alert setting](https://developers.zoom.us/docs/api/phone/ "operation/AddAnAlertSetting")
- [Assign phone numbers to a Zoom Room](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumberToZoomRoom")
- [Delete unassigned phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deleteUnassignedPhoneNumbers")
- [Update a private directory member](https://developers.zoom.us/docs/api/phone/ "operation/updateAPrivateDirectoryMember")
- [Delete directory backup routing rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteRoutingRule")
- [Assign a phone number to a user](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumber")
- [Delete a phone role](https://developers.zoom.us/docs/api/phone/ "operation/DeletePhoneRole")
- [Post SMS message](https://developers.zoom.us/docs/api/phone/ "operation/postSmsMessage")
- [Delete an extension's inbound block rule](https://developers.zoom.us/docs/api/phone/ "operation/DeleteExtensiontLevelInboundBlockRules")
- [Delete a non-primary auto receptionist](https://developers.zoom.us/docs/api/phone/ "operation/deleteAutoReceptionist")
- [Sync deskphones](https://developers.zoom.us/docs/api/phone/ "operation/syncPhoneDevice")
- [Update an emergency address](https://developers.zoom.us/docs/api/phone/ "operation/updateEmergencyAddress")
- [Update an auto receptionist](https://developers.zoom.us/docs/api/phone/ "operation/updateAutoReceptionist")
- [Update an SLG policy setting](https://developers.zoom.us/docs/api/phone/ "operation/updateSLGPolicySubSetting")
- [Update account policy](https://developers.zoom.us/docs/api/phone/ "operation/updateAccountPolicy")
- [Add a policy subsetting](https://developers.zoom.us/docs/api/phone/ "operation/AddPolicy")
- [Delete a line key setting.](https://developers.zoom.us/docs/api/phone/ "operation/DeleteLineKey")
- [Delete account level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteAccountOutboundCallingExceptionRule")
- [Add site level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/AddSiteOutboundCallingExceptionRule")
- [Delete a user's call history](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserCallHistory")
- [Apply template to common areas](https://developers.zoom.us/docs/api/phone/ "operation/ApplyTemplatetoCommonAreas")
- [Delete group call pickup objects](https://developers.zoom.us/docs/api/phone/ "operation/deleteGCP")
- [Add an auto receptionist](https://developers.zoom.us/docs/api/phone/ "operation/addAutoReceptionist")
- [Duplicate a phone role](https://developers.zoom.us/docs/api/phone/ "operation/DuplicatePhoneRole")
- [Add phone numbers for users' customized outbound caller ID](https://developers.zoom.us/docs/api/phone/ "operation/addUserOutboundCallerNumbers")
- [Delete a call handling setting](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallHandling")
- [Upload fax file](https://developers.zoom.us/docs/api/phone/ "operation/UploadFaxFiles")
- [Update provision template of a device](https://developers.zoom.us/docs/api/phone/ "operation/updateProvisionTemplateToDevice")
- [Delete common area level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteCommonAreaOutboundCallingExceptionRule")
- [Assign calling plans to a common area](https://developers.zoom.us/docs/api/phone/ "operation/assignCallingPlansToCommonArea")
- [Delete users from a directory of a site](https://developers.zoom.us/docs/api/phone/ "operation/DeleteUsersFromDirectoryBySite")
- [Add a group call pickup object](https://developers.zoom.us/docs/api/phone/ "operation/addGCP")
- [Add members to a private directory](https://developers.zoom.us/docs/api/phone/ "operation/addMembersToAPrivateDirectory")
- [Unassign all members](https://developers.zoom.us/docs/api/phone/ "operation/unassignAllMembers")
- [Add users to a directory of a site](https://developers.zoom.us/docs/api/phone/ "operation/AddUsersToDirectoryBySite")
- [Update firmware update rule](https://developers.zoom.us/docs/api/phone/ "operation/UpdateFirmwareRule")
- [Add user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/AddUserOutboundCallingExceptionRule")
- [Delete user level outbound calling exception rule](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserOutboundCallingExceptionRule")
- [Assign phone numbers to a common area](https://developers.zoom.us/docs/api/phone/ "operation/assignPhoneNumbersToCommonArea")
- [Add a firmware update rule](https://developers.zoom.us/docs/api/phone/ "operation/AddFirmwareRule")
- [Update common area setting](https://developers.zoom.us/docs/api/phone/ "operation/UpdateCommonAreaSetting")
- [Update call queue details](https://developers.zoom.us/docs/api/phone/ "operation/updateCallQueue")
- [Add a Zoom Room to a Zoom Phone](https://developers.zoom.us/docs/api/phone/ "operation/addZoomRoom")
- [Update external contact](https://developers.zoom.us/docs/api/phone/ "operation/updateExternalContact")
- [Add an emergency service location](https://developers.zoom.us/docs/api/phone/ "operation/addLocation")
- [Delete a call queue](https://developers.zoom.us/docs/api/phone/ "operation/deleteACallQueue")
- [Delete a CQ policy setting](https://developers.zoom.us/docs/api/phone/ "operation/removeCQPolicySubSetting")
- [Update user's calling plan](https://developers.zoom.us/docs/api/phone/ "operation/updateCallingPlan")
- [Update a user's profile settings](https://developers.zoom.us/docs/api/phone/ "operation/updateUserSettings")
- [Update auto receptionist IVR](https://developers.zoom.us/docs/api/phone/ "operation/updateAutoReceptionistIVR")
- [Delete an SLG policy setting](https://developers.zoom.us/docs/api/phone/ "operation/removeSLGPolicySubSetting")
- [Update a call queue's policy subsetting](https://developers.zoom.us/docs/api/phone/ "operation/updateCQPolicySubSetting")

### phone_call_log:master

View and manage all subaccounts' call logs

**Associated APIs:**

- [Get user's call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserCallLogs")
- [Get account's call logs](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountCallLogs")
- [Get call log details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallLogDetails")
- [Delete a user's call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteCallLog")
- [Delete a user's call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteUserCallHistory")

### phone_call_log:read

View your call history information

**Associated APIs:**

- [Get user's call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserCallHistory")
- [Get user's call logs](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserCallLogs")
- [Get call element](https://developers.zoom.us/docs/api/phone/ "operation/getCallElement")
- [Get call history detail](https://developers.zoom.us/docs/api/phone/ "operation/getCallHistoryDetail")
- [Get call log details](https://developers.zoom.us/docs/api/phone/ "operation/getCallLogDetails")

### phone_call_log:read:admin

View all users' call history information

**Associated APIs:**

- [Get account's call history](https://developers.zoom.us/docs/api/phone/ "operation/accountCallHistory")
- [Get call log details](https://developers.zoom.us/docs/api/phone/ "operation/getCallLogDetails")
- [Get call history detail](https://developers.zoom.us/docs/api/phone/ "operation/getCallHistoryDetail")
- [Get user's call logs](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserCallLogs")
- [Get call element](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallElement")
- [Get account's call logs](https://developers.zoom.us/docs/api/phone/ "operation/accountCallLogs")
- [Get call history](https://developers.zoom.us/docs/api/phone/ma/ "operation/getCallPath")

### phone_call_log:write

View and manage your call log information

**Associated APIs:**

- [Delete a user's call log](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallLog")
- [Delete a user's call history](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserCallHistory")

### phone_call_log:write:admin

View and manage all users' call log information

**Associated APIs:**

- [Delete a user's call log](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallLog")
- [Delete a user's call history](https://developers.zoom.us/docs/api/phone/ "operation/deleteUserCallHistory")

### phone_peering:master

View and manage subaccounts' E164 numbers sent via peering API

**Associated APIs:**

- [List peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/listPeeringPhoneNumbers")
- [Add peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/addPeeringPhoneNumbers")
- [Remove peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/deletePeeringPhoneNumbers")
- [Update peering phone numbers](https://developers.zoom.us/docs/api/phone/ma/ "operation/updatePeeringPhoneNumbers")
- [List carrier peering phone numbers.](https://developers.zoom.us/docs/api/phone/ma/ "operation/listCarrierPeeringPhoneNumbers")

### phone_peering:read:admin

View the E164 numbers sent via peering API

**Associated APIs:**

- [List ported numbers](https://developers.zoom.us/docs/api/phone/ "operation/listPortedNumbers")
- [Get ported numbers details](https://developers.zoom.us/docs/api/phone/ "operation/getPortedNumbersDetails")
- [List peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/listPeeringPhoneNumbers")
- [List carrier peering phone numbers.](https://developers.zoom.us/docs/api/phone/ "operation/listCarrierPeeringPhoneNumbers")

### phone_peering:write:admin

View and manage the E164 numbers sent via peering API

**Associated APIs:**

- [Update peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/updatePeeringPhoneNumbers")
- [Remove peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/deletePeeringPhoneNumbers")
- [Add peering phone numbers](https://developers.zoom.us/docs/api/phone/ "operation/addPeeringPhoneNumbers")

### phone_recording:master

View and manage subaccounts' call recording information

**Associated APIs:**

- [Get user's recordings](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserRecordings")
- [Download a phone recording transcript](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneDownloadRecordingTranscript")
- [Get call recordings](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPhoneRecordings")
- [Get recording by call ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/getPhoneRecordingsByCallIdOrCallLogId")
- [Download a phone recording](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneDownloadRecordingFile")

### phone_recording:read

View your call recording information

**Associated APIs:**

- [Get user's recordings](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserRecordings")
- [Download a phone recording](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingFile")
- [Get recording by call ID](https://developers.zoom.us/docs/api/phone/ "operation/getPhoneRecordingsByCallIdOrCallLogId")
- [Download a phone recording transcript](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingTranscript")

### phone_recording:read:admin

View all users' recording information

**Associated APIs:**

- [Download a phone recording transcript](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingTranscript")
- [Get call recordings](https://developers.zoom.us/docs/api/phone/ "operation/getPhoneRecordings")
- [Get meeting recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingGet")
- [Download a phone recording](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadRecordingFile")
- [Get recording by call ID](https://developers.zoom.us/docs/api/phone/ "operation/getPhoneRecordingsByCallIdOrCallLogId")
- [Get user's recordings](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserRecordings")

### phone_recording:write

View and manage your call recording information

**Associated APIs:**

- [Delete a call recording](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallRecording")
- [Update Auto Delete Field](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAutoDeleteField")
- [Update Recording Status](https://developers.zoom.us/docs/api/phone/ "operation/UpdateRecordingStatus")

### phone_recording:write:admin

View and manage all users' call recording information

**Associated APIs:**

- [Update Auto Delete Field](https://developers.zoom.us/docs/api/phone/ "operation/UpdateAutoDeleteField")
- [Delete a call recording](https://developers.zoom.us/docs/api/phone/ "operation/deleteCallRecording")
- [Update Recording Status](https://developers.zoom.us/docs/api/phone/ "operation/UpdateRecordingStatus")

### phone_sms:master

View and manage all sub accounts' Zoom Phone SMS information

**Associated APIs:**

- [Get user's SMS sessions](https://developers.zoom.us/docs/api/phone/ma/ "operation/userSmsSession")
- [Get account's SMS sessions](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountSmsSession")
- [Get SMS by message ID](https://developers.zoom.us/docs/api/phone/ma/ "operation/smsByMessageId")
- [Get SMS session details](https://developers.zoom.us/docs/api/phone/ma/ "operation/smsSessionDetails")

### phone_sms:read

View your Zoom Phone SMS information

**Associated APIs:**

- [Get SMS by message ID](https://developers.zoom.us/docs/api/phone/ "operation/smsByMessageId")
- [Get user's SMS sessions](https://developers.zoom.us/docs/api/phone/ "operation/userSmsSession")
- [List user's SMS sessions in descending order](https://developers.zoom.us/docs/api/phone/ "operation/GetSmsSessions")
- [Sync SMS by session ID](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionSync")
- [Get account's SMS sessions](https://developers.zoom.us/docs/api/phone/ "operation/accountSmsSession")
- [Get SMS session details](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionDetails")

### phone_sms:read:admin

View all users' Zoom Phone SMS information

**Associated APIs:**

- [Get user's SMS sessions](https://developers.zoom.us/docs/api/phone/ "operation/userSmsSession")
- [Get account's SMS sessions](https://developers.zoom.us/docs/api/phone/ "operation/accountSmsSession")
- [Get SMS session details](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionDetails")
- [Get SMS by message ID](https://developers.zoom.us/docs/api/phone/ "operation/smsByMessageId")
- [List user's SMS sessions in descending order](https://developers.zoom.us/docs/api/phone/ "operation/GetSmsSessions")
- [Sync SMS by session ID](https://developers.zoom.us/docs/api/phone/ "operation/smsSessionSync")

### phone_sms:write

View and manage your Zoom Phone SMS information

**Associated APIs:**

- [Post SMS message](https://developers.zoom.us/docs/api/phone/ "operation/postSmsMessage")

### phone_sms:write:admin

View and manage all users' Zoom Phone SMS information

**Associated APIs:**

- [Post SMS message](https://developers.zoom.us/docs/api/phone/ "operation/postSmsMessage")

### phone_voicemail:master

View and manage subaccounts' call voicemails

**Associated APIs:**

- [Download a phone voicemail](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneDownloadVoicemailFile")
- [Delete a voicemail](https://developers.zoom.us/docs/api/phone/ma/ "operation/deleteVoicemail")
- [Get user voicemail details from a call log](https://developers.zoom.us/docs/api/phone/ma/ "operation/getVoicemailDetailsByCallIdOrCallLogId")
- [Get voicemail details](https://developers.zoom.us/docs/api/phone/ma/ "operation/getVoicemailDetails")
- [Get account voicemails](https://developers.zoom.us/docs/api/phone/ma/ "operation/accountVoiceMails")
- [Get user's voicemails](https://developers.zoom.us/docs/api/phone/ma/ "operation/phoneUserVoiceMails")

### phone_voicemail:read

View your call voicemail information

**Associated APIs:**

- [Get voicemail details](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetails")
- [Get user voicemail details from a call log](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetailsByCallIdOrCallLogId")
- [Get user's voicemails](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserVoiceMails")
- [Download a phone voicemail](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadVoicemailFile")

### phone_voicemail:read:admin

View all users' call voicemail information

**Associated APIs:**

- [Get account voicemails](https://developers.zoom.us/docs/api/phone/ "operation/accountVoiceMails")
- [Download a phone voicemail](https://developers.zoom.us/docs/api/phone/ "operation/phoneDownloadVoicemailFile")
- [Get voicemail details](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetails")
- [Get user's voicemails](https://developers.zoom.us/docs/api/phone/ "operation/phoneUserVoiceMails")
- [Get user voicemail details from a call log](https://developers.zoom.us/docs/api/phone/ "operation/getVoicemailDetailsByCallIdOrCallLogId")

### phone_voicemail:write

View and manage your call voicemail information

**Associated APIs:**

- [Delete a voicemail](https://developers.zoom.us/docs/api/phone/ "operation/deleteVoicemail")
- [Update Voicemail Read Status](https://developers.zoom.us/docs/api/phone/ "operation/updateVoicemailReadStatus")

### phone_voicemail:write:admin

View and manage all users' call voicemail information

**Associated APIs:**

- [Delete a voicemail](https://developers.zoom.us/docs/api/phone/ "operation/deleteVoicemail")
- [Update Voicemail Read Status](https://developers.zoom.us/docs/api/phone/ "operation/updateVoicemailReadStatus")

## QualityManagement

### qm_evaluations:read

Read evaluations

### qm_evaluations:read:admin

Read evaluations

### qm_interactions:read

View interactions

### qm_interactions:read:admin

View interactions

## Recording

### recording:master

View and manage sub account's user recordings

**Associated APIs:**

- [List all recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingsList")
- [List archived files](https://developers.zoom.us/docs/api/meetings/ma/ "operation/listArchivedFiles")
- [List an account's recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListRecordingsOfAnAccount")
- [Delete a recording file for a meeting or webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingDeleteOne")
- [Recover meeting recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingStatusUpdate")
- [Update registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingRegistrantQuestionUpdate")
- [Create a recording registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRecordingRegistrantCreate")
- [Recover a single recording](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingStatusUpdateOne")
- [Get meeting recording settings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingSettingUpdate")
- [Delete meeting or webinar recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingDelete")
- [Update a registrant's status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRecordingRegistrantStatus")
- [Update meeting recording settings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingSettingsUpdate")
- [Get meeting recordings](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingGet")
- [List recording registrants](https://developers.zoom.us/docs/api/meetings/ma/ "operation/meetingRecordingRegistrants")
- [Get registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/recordingRegistrantsQuestionsGet")

### recording:read

View your recordings

**Associated APIs:**

- [Get a meeting transcript](https://developers.zoom.us/docs/api/meetings/ "operation/GetMeetingTranscript")
- [Get meeting recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingGet")
- [Get registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/recordingRegistrantsQuestionsGet")
- [List recording registrants](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRecordingRegistrants")
- [List all recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingsList")
- [Get a meeting's archived files](https://developers.zoom.us/docs/api/meetings/ "operation/getArchivedFiles")
- [Get meeting recording settings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingSettingUpdate")

### recording:read:admin

View all user recordings

**Associated APIs:**

- [Get a meeting transcript](https://developers.zoom.us/docs/api/meetings/ "operation/GetMeetingTranscript")
- [List recording registrants](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRecordingRegistrants")
- [Get meeting recording settings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingSettingUpdate")
- [List all recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingsList")
- [List archived files](https://developers.zoom.us/docs/api/meetings/ "operation/listArchivedFiles")
- [Get registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/recordingRegistrantsQuestionsGet")
- [Get archived file statistics](https://developers.zoom.us/docs/api/meetings/ "operation/getArchivedFileStatistics")

### recording:write

View and manage your recordings

**Associated APIs:**

- [Create a recording registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRecordingRegistrantCreate")
- [Update a registrant's status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRecordingRegistrantStatus")
- [Delete a recording file for a meeting or webinar](https://developers.zoom.us/docs/api/meetings/ "operation/recordingDeleteOne")
- [Update an archived file's auto-delete status](https://developers.zoom.us/docs/api/meetings/ "operation/updateArchivedFile")
- [Recover meeting recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingStatusUpdate")
- [Update meeting recording settings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingSettingsUpdate")
- [Delete a meeting or webinar transcript](https://developers.zoom.us/docs/api/meetings/ "operation/DeleteMeetingTranscript")
- [Recover a single recording](https://developers.zoom.us/docs/api/meetings/ "operation/recordingStatusUpdateOne")
- [Get a meeting transcript](https://developers.zoom.us/docs/api/meetings/ "operation/GetMeetingTranscript")
- [Delete meeting or webinar recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingDelete")
- [Update registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/recordingRegistrantQuestionUpdate")

### recording:write:admin

View and manage all user recordings

**Associated APIs:**

- [Recover a single recording](https://developers.zoom.us/docs/api/meetings/ "operation/recordingStatusUpdateOne")
- [Delete meeting or webinar recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingDelete")
- [Update an archived file's auto-delete status](https://developers.zoom.us/docs/api/meetings/ "operation/updateArchivedFile")
- [Update registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/recordingRegistrantQuestionUpdate")
- [Create a recording registrant](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRecordingRegistrantCreate")
- [Update meeting recording settings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingSettingsUpdate")
- [Delete a meeting's archived files](https://developers.zoom.us/docs/api/meetings/ "operation/deleteArchivedFiles")
- [Update a registrant's status](https://developers.zoom.us/docs/api/meetings/ "operation/meetingRecordingRegistrantStatus")
- [Delete a recording file for a meeting or webinar](https://developers.zoom.us/docs/api/meetings/ "operation/recordingDeleteOne")
- [Recover meeting recordings](https://developers.zoom.us/docs/api/meetings/ "operation/recordingStatusUpdate")
- [Get a meeting transcript](https://developers.zoom.us/docs/api/meetings/ "operation/GetMeetingTranscript")
- [Delete a meeting or webinar transcript](https://developers.zoom.us/docs/api/meetings/ "operation/DeleteMeetingTranscript")

## Report

### report:master

View sub account's report data

**Associated APIs:**

- [Get webinar participant reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportWebinarParticipants")
- [Get meeting reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetings")
- [Get webinar Q&A report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportWebinarQA")
- [Get telephone reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportTelephone")
- [Get operation logs report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportOperationLogs")
- [Get remote support report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Getremotesupportreport")
- [Get sign In / sign out activity report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportSignInSignOutActivities")
- [Get webinar poll reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportWebinarPolls")
- [Get upcoming events reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportUpcomingEvents")
- [Get a meeting activities report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingactivitylogs")
- [Get cloud recording usage report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportCloudRecording")
- [Get meeting Q&A report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingQA")
- [Get daily usage report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportDaily")
- [Get webinar detail reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportWebinarDetails")
- [Get billing invoice reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getBillingInvoicesReports")
- [Get meeting poll reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingPolls")
- [Get meeting participant reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingParticipants")
- [Get history meeting and webinar list](https://developers.zoom.us/docs/api/meetings/ma/ "operation/Gethistorymeetingandwebinarlist")
- [Get billing reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getBillingReport")
- [Get meeting survey report](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingSurvey")
- [Get meeting detail reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportMeetingDetails")
- [Get active or inactive host reports](https://developers.zoom.us/docs/api/meetings/ma/ "operation/reportUsers")

### report:read:admin

View report data

**Associated APIs:**

- [Get upcoming events reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportUpcomingEvents")
- [Get meeting detail reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingDetails")
- [Get sign In / sign out activity report](https://developers.zoom.us/docs/api/meetings/ "operation/reportSignInSignOutActivities")
- [Get remote support report](https://developers.zoom.us/docs/api/meetings/ "operation/Getremotesupportreport")
- [Get billing reports](https://developers.zoom.us/docs/api/meetings/ "operation/getBillingReport")
- [Get meeting survey report](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingSurvey")
- [Get daily usage report](https://developers.zoom.us/docs/api/meetings/ "operation/reportDaily")
- [Get billing invoice reports](https://developers.zoom.us/docs/api/meetings/ "operation/getBillingInvoicesReports")
- [Get webinar Q&A report](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarQA")
- [Get active or inactive host reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportUsers")
- [Get meeting participant reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingParticipants")
- [Get meeting poll reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingPolls")
- [Get webinar survey report](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarSurvey")
- [Get webinar detail reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarDetails")
- [Get telephone reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportTelephone")
- [Get history meeting and webinar list](https://developers.zoom.us/docs/api/meetings/ "operation/Gethistorymeetingandwebinarlist")
- [Get meeting Q&A report](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingQA")
- [Get webinar participant reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarParticipants")
- [Get cloud recording usage report](https://developers.zoom.us/docs/api/meetings/ "operation/reportCloudRecording")
- [Get meeting reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetings")
- [Get webinar poll reports](https://developers.zoom.us/docs/api/meetings/ "operation/reportWebinarPolls")
- [Get a meeting activities report](https://developers.zoom.us/docs/api/meetings/ "operation/reportMeetingactivitylogs")
- [Get operation logs report](https://developers.zoom.us/docs/api/meetings/ "operation/reportOperationLogs")

### report_chat:read:admin

View your team chat history report

**Associated APIs:**

- [Get chat message reports](https://developers.zoom.us/docs/api/chat/ "operation/reportChatMessages")
- [Get chat sessions reports](https://developers.zoom.us/docs/api/chat/ "operation/reportChatSessions")

### zva_report:read:admin

View zva engagements

**Associated APIs:**

- [Get ZVA transcripts](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVATranscripts")
- [Get ZVA variable details](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVAengagementvariabledetails")
- [Get ZVA query details](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVAQueryDetails")
- [Get ZVA Surveys](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVASurveys")
- [Get ZVA engagements](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVAEngagements")

## Role

### role:master

View and manage sub account user roles

**Associated APIs:**

- [Assign a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/AddRoleMembers")
- [Get role information](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getRoleInformation")
- [Create a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/createRole")
- [Update role information](https://developers.zoom.us/docs/api/accounts/ma/ "operation/updateRole")
- [List members in a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/roleMembers")
- [List roles](https://developers.zoom.us/docs/api/accounts/ma/ "operation/roles")
- [Unassign a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/roleMemberDelete")
- [Delete a role](https://developers.zoom.us/docs/api/accounts/ma/ "operation/deleteRole")

### role:read:admin

View all user roles

**Associated APIs:**

- [List members in a role](https://developers.zoom.us/docs/api/accounts/ "operation/roleMembers")
- [List roles](https://developers.zoom.us/docs/api/accounts/ "operation/roles")
- [Get role information](https://developers.zoom.us/docs/api/accounts/ "operation/getRoleInformation")

### role:write:admin

View and manage all user roles

**Associated APIs:**

- [List roles](https://developers.zoom.us/docs/api/accounts/ "operation/roles")
- [Update role information](https://developers.zoom.us/docs/api/accounts/ "operation/updateRole")
- [Delete a role](https://developers.zoom.us/docs/api/accounts/ "operation/deleteRole")
- [Unassign a role](https://developers.zoom.us/docs/api/accounts/ "operation/roleMemberDelete")
- [Assign a role](https://developers.zoom.us/docs/api/accounts/ "operation/AddRoleMembers")
- [Get role information](https://developers.zoom.us/docs/api/accounts/ "operation/getRoleInformation")
- [Create a role](https://developers.zoom.us/docs/api/accounts/ "operation/createRole")
- [List members in a role](https://developers.zoom.us/docs/api/accounts/ "operation/roleMembers")

## Room

### room:master

View and manage sub account's Zoom Rooms information

**Associated APIs:**

- [Get Digital Signage content folder](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Getdigitalsignagecontentfolderdetails")
- [Get device information](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getRoomDevices")
- [Change a Zoom Room's location](https://developers.zoom.us/docs/api/rooms/ma/ "operation/changeZRLocation")
- [List Digital Signage library playlists](https://developers.zoom.us/docs/api/rooms/ma/ "operation/ListDigitalSignagelibraryplaylists")
- [Create a device profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/createRoomDeviceProfile")
- [Get Digital Signage library playlist content items](https://developers.zoom.us/docs/api/rooms/ma/ "operation/GetDigitalSignagelibraryplaylistcontentitems")
- [Get Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ma/ "operation/GetDigitalSignagelibraryplaylist")
- [Get Zoom Room location profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRLocationProfile")
- [Update Zoom Room location profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZRLocationProfile")
- [Get Zoom Room account profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRAccountProfile")
- [Delete a location](https://developers.zoom.us/docs/api/rooms/ma/ "operation/deleteAZRLocation")
- [Get Digital Signage content item](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Getdigitalsignagecontentitem")
- [Get Zoom Room settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRSettings")
- [Delete a device profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/deleteRoomProfile")
- [List digital signage contents](https://developers.zoom.us/docs/api/rooms/ma/ "operation/listDigitalSignageContent")
- [Get Zoom Rooms virtual controller URL](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getWebzrcUrl")
- [Add a digital signage URL](https://developers.zoom.us/docs/api/rooms/ma/ "operation/AddadigitalsignageURL")
- [Get location settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRLocationSettings")
- [List Zoom Rooms](https://developers.zoom.us/docs/api/rooms/ma/ "operation/listZoomRooms")
- [List Digital Signage content items](https://developers.zoom.us/docs/api/rooms/ma/ "operation/GETListdigitalsignagecontentitems")
- [Update Zoom Room account profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZRAccProfile")
- [Use Zoom Room controls](https://developers.zoom.us/docs/api/rooms/ma/ "operation/ZoomRoomsControls")
- [List device profiles](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getRoomProfiles")
- [Update Zoom Room account settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZoomRoomAccSettings")
- [Update Digital Signage library playlist content items](https://developers.zoom.us/docs/api/rooms/ma/ "operation/UpdateDigitalSignagelibraryplaylistcontentitems")
- [Get Zoom Room location structure](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRLocationStructure")
- [Update location settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZRLocationSettings")
- [Change Zoom Rooms app version](https://developers.zoom.us/docs/api/rooms/ma/ "operation/changeZoomRoomsAppVersion")
- [Delete a Digital Signage content folder](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Deleteadigitalsignagecontentfolder")
- [Change the assigned parent location](https://developers.zoom.us/docs/api/rooms/ma/ "operation/changeParentLocation")
- [Add a location](https://developers.zoom.us/docs/api/rooms/ma/ "operation/addAZRLocation")
- [Update a digital signage content folder](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Updateadigitalsignagecontentfolder")
- [Update E911 digital signage](https://developers.zoom.us/docs/api/rooms/ma/ "operation/manageE911signage")
- [Add a digital signage content folder](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Addadigitalsignagecontentfolder")
- [Add a Zoom Room](https://developers.zoom.us/docs/api/rooms/ma/ "operation/addARoom")
- [Add a Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ma/ "operation/AddaDigitalSignagelibraryplaylist")
- [Config Zoom Room Controller Apps](https://developers.zoom.us/docs/api/rooms/ "operation/ConfigZoomRoomControllerApps")
- [Delete Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ma/ "operation/DeleteDigitalSignagelibraryplaylist")
- [Delete a Digital Signage content item](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Deleteadigitalsignagecontentitem")
- [Delete a Zoom Room](https://developers.zoom.us/docs/api/rooms/ma/ "operation/deleteAZoomRoom")
- [Update Zoom Room settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZRSettings")
- [Update Zoom Rooms location structure](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateZoomRoomsLocationStructure")
- [List Zoom Room locations](https://developers.zoom.us/docs/api/rooms/ma/ "operation/listZRLocations")
- [Get Zoom Room account settings](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getZRAccountSettings")
- [Update a device profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/updateDeviceProfile")
- [Update a Digital Signage content item attributes](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Updateadigitalsignagecontentitemattributes")
- [Get a device profile](https://developers.zoom.us/docs/api/rooms/ma/ "operation/getRoomProfile")
- [Update a Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ma/ "operation/UpdateaDigitalSignagelibraryplaylist")
- [List Zoom Room devices](https://developers.zoom.us/docs/api/rooms/ma/ "operation/listZRDevices")

### room:read:admin

View all users' Zoom Rooms information

**Associated APIs:**

- [Get Digital Signage content folder](https://developers.zoom.us/docs/api/rooms/ "operation/Getdigitalsignagecontentfolderdetails")
- [Get device information](https://developers.zoom.us/docs/api/rooms/ "operation/getRoomDevices")
- [List released workspaces by timeout](https://developers.zoom.us/docs/api/rooms/ "operation/getWorksapceReservationReleaseInof")
- [Get Zoom Rooms virtual controller URL](https://developers.zoom.us/docs/api/rooms/ "operation/getWebzrcUrl")
- [List digital signage contents](https://developers.zoom.us/docs/api/rooms/ "operation/listDigitalSignageContent")
- [Get Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ "operation/GetDigitalSignagelibraryplaylist")
- [List Digital Signage library playlists](https://developers.zoom.us/docs/api/rooms/ "operation/ListDigitalSignagelibraryplaylists")
- [Get Zoom Room account profile](https://developers.zoom.us/docs/api/rooms/ "operation/getZRAccountProfile")
- [Get Digital Signage content item](https://developers.zoom.us/docs/api/rooms/ "operation/Getdigitalsignagecontentitem")
- [List Zoom Rooms background image library contents](https://developers.zoom.us/docs/api/rooms/ "operation/ListZoomRoomsbackgroundimagelibrarycontents")
- [Get Zoom Room settings](https://developers.zoom.us/docs/api/rooms/ "operation/getZRSettings")
- [Get Digital Signage library playlist content items](https://developers.zoom.us/docs/api/rooms/ "operation/GetDigitalSignagelibraryplaylistcontentitems")
- [List Zoom Room devices](https://developers.zoom.us/docs/api/rooms/ "operation/listZRDevices")
- [Get Zoom Room account settings](https://developers.zoom.us/docs/api/rooms/ "operation/getZRAccountSettings")
- [Get Zoom Room sensor data](https://developers.zoom.us/docs/api/rooms/ "operation/getZRSensorData")
- [Get Zoom Rooms background image library content](https://developers.zoom.us/docs/api/rooms/ "operation/GetZoomRoomsBackgroundImageLibraryContent")
- [Get a device profile](https://developers.zoom.us/docs/api/rooms/ "operation/getRoomProfile")
- [Get a calendar resource by ID](https://developers.zoom.us/docs/api/rooms/ "operation/getCalendarResourceById")
- [List Digital Signage library playlist published rooms](https://developers.zoom.us/docs/api/rooms/ "operation/ListDigitalSignagelibraryplaylistpublishedrooms")
- [List all Zoom Room Tags](https://developers.zoom.us/docs/api/rooms/ "operation/listZoomRoomTags")
- [List device profiles](https://developers.zoom.us/docs/api/rooms/ "operation/getRoomProfiles")
- [List default Zoom Rooms background image library contents](https://developers.zoom.us/docs/api/rooms/ "operation/ListDefaultZoomRoomsBackgroundImageLibrarycontents")
- [Get Zoom Room profile](https://developers.zoom.us/docs/api/rooms/ "operation/getZRProfile")
- [List Zoom Room locations](https://developers.zoom.us/docs/api/rooms/ "operation/listZRLocations")
- [List calendar services](https://developers.zoom.us/docs/api/rooms/ "operation/getCalendarServices")
- [Get Zoom Rooms Background Image Library Folder](https://developers.zoom.us/docs/api/rooms/ "operation/GetZoomRoomsBackgroundLibraryFolder")
- [List Zoom Rooms Background Image Library Folders](https://developers.zoom.us/docs/api/rooms/ "operation/ListZoomRoomsBackgroundLibraryFolders")
- [List Zoom Rooms](https://developers.zoom.us/docs/api/rooms/ "operation/listZoomRooms")
- [List Digital Signage content items](https://developers.zoom.us/docs/api/rooms/ "operation/GETListdigitalsignagecontentitems")
- [List calendar resources by calendar service](https://developers.zoom.us/docs/api/rooms/ "operation/getCalendarResourcesByServiceId")
- [Get Zoom Room location structure](https://developers.zoom.us/docs/api/rooms/ "operation/getZRLocationStructure")
- [Get Zoom Room location profile](https://developers.zoom.us/docs/api/rooms/ "operation/getZRLocationProfile")
- [Get location settings](https://developers.zoom.us/docs/api/rooms/ "operation/getZRLocationSettings")

### room:write:admin

View and manage all users' Zoom Rooms information

**Associated APIs:**

- [Delete a Digital Signage content item](https://developers.zoom.us/docs/api/rooms/ "operation/Deleteadigitalsignagecontentitem")
- [Delete a Zoom Room](https://developers.zoom.us/docs/api/rooms/ "operation/deleteAZoomRoom")
- [Update Zoom Room account profile](https://developers.zoom.us/docs/api/rooms/ "operation/updateZRAccProfile")
- [Delete a calendar service](https://developers.zoom.us/docs/api/rooms/ "operation/deleteACalendarService")
- [Update location settings](https://developers.zoom.us/docs/api/rooms/ "operation/updateZRLocationSettings")
- [Change Zoom Rooms app version](https://developers.zoom.us/docs/api/rooms/ "operation/changeZoomRoomsAppVersion")
- [Update a Zoom Room profile](https://developers.zoom.us/docs/api/rooms/ "operation/updateRoomProfile")
- [Add a calendar resource to a calendar service](https://developers.zoom.us/docs/api/rooms/ "operation/addACalendarResourceToCalendarService")
- [Update Digital Signage library playlist published rooms](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateDigitalSignagelibraryplaylistpublishedrooms")
- [Add a digital signage content folder](https://developers.zoom.us/docs/api/rooms/ "operation/Addadigitalsignagecontentfolder")
- [Add a Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ "operation/AddaDigitalSignagelibraryplaylist")
- [Delete Zoom Rooms Background Image Library Content](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteZoomRoomsBackgroundImageLibraryContent")
- [Un-assign Tags from a Zoom Room](https://developers.zoom.us/docs/api/rooms/ "operation/unassignZoomRoomTag")
- [Config Zoom Room Controller Apps](https://developers.zoom.us/docs/api/rooms/ "operation/ConfigZoomRoomControllerApps")
- [Delete Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteDigitalSignagelibraryplaylist")
- [Add a digital signage URL](https://developers.zoom.us/docs/api/rooms/ "operation/AddadigitalsignageURL")
- [Update Zoom Room settings](https://developers.zoom.us/docs/api/rooms/ "operation/updateZRSettings")
- [Update Zoom Rooms location structure](https://developers.zoom.us/docs/api/rooms/ "operation/updateZoomRoomsLocationStructure")
- [Update Digital Signage library playlist content items](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateDigitalSignagelibraryplaylistcontentitems")
- [Start calendar service sync process](https://developers.zoom.us/docs/api/rooms/ "operation/syncACalendarService")
- [Create a new Zoom Rooms Tag](https://developers.zoom.us/docs/api/rooms/ "operation/createZoomRoomTag")
- [Create a device profile](https://developers.zoom.us/docs/api/rooms/ "operation/createRoomDeviceProfile")
- [Delete Zoom Rooms Background Image Library Folder](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteZoomRoomsBackgroundLibraryFolder")
- [Delete a Digital Signage content folder](https://developers.zoom.us/docs/api/rooms/ "operation/Deleteadigitalsignagecontentfolder")
- [Change a Zoom Room's location](https://developers.zoom.us/docs/api/rooms/ "operation/changeZRLocation")
- [Update Zoom Room account settings](https://developers.zoom.us/docs/api/rooms/ "operation/updateZoomRoomAccSettings")
- [Delete a calendar resource](https://developers.zoom.us/docs/api/rooms/ "operation/deleteACalendarResource")
- [Update a Digital Signage image or video file](https://developers.zoom.us/docs/api/rooms/ "operation/Updateadigitalsignageimageorvideofile")
- [Add a Zoom Room](https://developers.zoom.us/docs/api/rooms/ "operation/addARoom")
- [Add a digital signage image or video](https://developers.zoom.us/docs/api/rooms/ "operation/Adddigitalsignageimageorvideo")
- [Use Zoom Room controls](https://developers.zoom.us/docs/api/rooms/ "operation/ZoomRoomsControls")
- [Update a digital signage content folder](https://developers.zoom.us/docs/api/rooms/ "operation/Updateadigitalsignagecontentfolder")
- [Update a Digital Signage content item attributes](https://developers.zoom.us/docs/api/rooms/ "operation/Updateadigitalsignagecontentitemattributes")
- [Add a location](https://developers.zoom.us/docs/api/rooms/ "operation/addAZRLocation")
- [Update E911 digital signage](https://developers.zoom.us/docs/api/rooms/ "operation/manageE911signage")
- [Delete a Zoom Room user device](https://developers.zoom.us/docs/api/rooms/ "operation/deleteDevice")
- [Assign Tags to Zoom Rooms By Location ID](https://developers.zoom.us/docs/api/rooms/ "operation/AssignTagsToZoomRoomsByLocationID")
- [Delete a device profile](https://developers.zoom.us/docs/api/rooms/ "operation/deleteRoomProfile")
- [Delete a location](https://developers.zoom.us/docs/api/rooms/ "operation/deleteAZRLocation")
- [Delete Tag](https://developers.zoom.us/docs/api/rooms/ "operation/deleteZoomRoomTag")
- [Update a device profile](https://developers.zoom.us/docs/api/rooms/ "operation/updateDeviceProfile")
- [Get a device profile](https://developers.zoom.us/docs/api/rooms/ "operation/getRoomProfile")
- [Update Zoom Rooms background image library content](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateZoomRoomsBackgroundImageLibraryContent")
- [Update a Digital Signage library playlist](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateaDigitalSignagelibraryplaylist")
- [Edit Tag](https://developers.zoom.us/docs/api/rooms/ "operation/editZoomRoomTag")
- [Update Zoom Room location profile](https://developers.zoom.us/docs/api/rooms/ "operation/updateZRLocationProfile")
- [Add Zoom Rooms Background Image Library Folder](https://developers.zoom.us/docs/api/rooms/ "operation/AddZoomRoomsBackgroundLibraryFolder")
- [Change the assigned parent location](https://developers.zoom.us/docs/api/rooms/ "operation/changeParentLocation")
- [Assign Tags to a Zoom Room](https://developers.zoom.us/docs/api/rooms/ "operation/AssignTagsToAZoomRoom")
- [Update Zoom Rooms Background Image Library Folder](https://developers.zoom.us/docs/api/rooms/ "operation/UpdateaZoomRoomsBackgroundLibraryFolderName")
- [Add Zoom Rooms background image library content](https://developers.zoom.us/docs/api/rooms/ "operation/AddZoomRoomsBackgroundImageLibraryContent")

## Rooms Web

### room:read:master

View sub account's Zoom Rooms information

**Associated APIs:**

- [List Digital Signage library playlist published rooms](https://developers.zoom.us/docs/api/rooms/ma/ "operation/ListDigitalSignagelibraryplaylistpublishedrooms")

### room:write:master

Manage sub account's Zoom Rooms information

**Associated APIs:**

- [Update Digital Signage library playlist published rooms](https://developers.zoom.us/docs/api/rooms/ma/ "operation/UpdateDigitalSignagelibraryplaylistpublishedrooms")
- [Add a digital signage image or video](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Adddigitalsignageimageorvideo")
- [Delete a Digital Signage content item](https://developers.zoom.us/docs/api/rooms/ "operation/Deleteadigitalsignagecontentitem")
- [Update a Digital Signage image or video file](https://developers.zoom.us/docs/api/rooms/ma/ "operation/Updateadigitalsignageimageorvideofile")

## SCIM2

### scim2

Call Zoom SCIM2 API

**Associated APIs:**

- [Get a user](https://developers.zoom.us/docs/api/scim2/ "operation/userSCIM2Get")
- [List users](https://developers.zoom.us/docs/api/scim2/ "operation/userSCIM2List")
- [List groups](https://developers.zoom.us/docs/api/scim2/ "operation/groupSCIM2List")
- [Delete a group](https://developers.zoom.us/docs/api/scim2/ "operation/groupSCIM2Delete")
- [Create a group](https://developers.zoom.us/docs/api/scim2/ "operation/groupScim2Create")
- [Update a group](https://developers.zoom.us/docs/api/scim2/ "operation/groupSCIM2Update")
- [Deactivate a user](https://developers.zoom.us/docs/api/scim2/ "operation/userADSCIM2Deactivate")
- [Get a group](https://developers.zoom.us/docs/api/scim2/ "operation/groupSCIM2Get")
- [Update a user](https://developers.zoom.us/docs/api/scim2/ "operation/userSCIM2Update")
- [Create a user](https://developers.zoom.us/docs/api/scim2/ "operation/userScim2Create")
- [Delete a user](https://developers.zoom.us/docs/api/scim2/ "operation/userSCIM2Delete")

## SIP

### sip_phone:master

View and manage sub account's SIP phone information

**Associated APIs:**

- [Delete SIP phone](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteSIPPhonePhones")
- [Enable SIP phone](https://developers.zoom.us/docs/api/meetings/ma/ "operation/EnableSIPPhonePhones")
- [Update SIP phone](https://developers.zoom.us/docs/api/meetings/ma/ "operation/UpdateSIPPhonePhones")
- [List SIP phones](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListSIPPhonePhones")

### sip_phone:read:admin

View all users' SIP phone information

**Associated APIs:**

- [List SIP phones](https://developers.zoom.us/docs/api/meetings/ "operation/ListSIPPhonePhones")

### sip_phone:write:admin

View and manage all users' SIP phone information

**Associated APIs:**

- [Delete SIP phone](https://developers.zoom.us/docs/api/meetings/ "operation/deleteSIPPhonePhones")
- [Update SIP phone](https://developers.zoom.us/docs/api/meetings/ "operation/UpdateSIPPhonePhones")
- [Enable SIP phone](https://developers.zoom.us/docs/api/meetings/ "operation/EnableSIPPhonePhones")

### sip_trunk:master

View and manage sub account's SIP trunk information

**Associated APIs:**

- [Delete a SIP trunk](https://developers.zoom.us/docs/api/meetings/ma/ "operation/DeleteASIPTrunk")
- [Delete all numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/DeleteAllNumbers")
- [Update an internal number](https://developers.zoom.us/docs/api/meetings/ma/ "operation/UpdateAnInternalNumber")
- [Assign SIP trunk configuration](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AssignSIPTrunkConfiguration")
- [Get SIP trunk configuration](https://developers.zoom.us/docs/api/meetings/ma/ "operation/GetSIPTrunkConfiguration")
- [Assign numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AssignNumbers")
- [Delete internal call-out country](https://developers.zoom.us/docs/api/meetings/ma/ "operation/DeleteInternalCall-outCountry")
- [Add internal numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AddInternalNumbers")
- [Delete an internal number](https://developers.zoom.us/docs/api/meetings/ma/ "operation/DeleteAnInternalNumber")
- [List SIP trunks](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListSIPTrunks")
- [Add internal call-out countries](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AddInternalCall-outCountries")
- [Assign SIP trunks](https://developers.zoom.us/docs/api/meetings/ma/ "operation/AssignSIPTrunks")
- [List SIP trunk numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/listSipTrunkNumbers")
- [List internal numbers](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListInternalNumbers")
- [List internal call-out countries](https://developers.zoom.us/docs/api/meetings/ma/ "operation/ListInternalCall-outCountries")

## SMS

### contact_center_sms:write:admin

send sms

**Associated APIs:**

- [Send an SMS](https://developers.zoom.us/docs/api/contact-center/ "operation/contactCenterSMS")

## Scheduler

### scheduler:read

View scheduler

**Associated APIs:**

- [List schedules](https://developers.zoom.us/docs/api/phone/ "operation/list_schedules")
- [List scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/list_scheduled_events")
- [get routing response](https://developers.zoom.us/docs/api/phone/ "operation/Getroutingresponse")
- [List availability](https://developers.zoom.us/docs/api/phone/ "operation/list_availability")
- [Get scheduled event attendee](https://developers.zoom.us/docs/api/phone/ "operation/get_scheduled_event_attendee")
- [Report analytics](https://developers.zoom.us/docs/api/phone/ "operation/report_analytics")
- [List team](https://developers.zoom.us/docs/api/phone/ "operation/Listteam")
- [Get user](https://developers.zoom.us/docs/api/phone/ "operation/get_user")
- [Get availability](https://developers.zoom.us/docs/api/phone/ "operation/get_availability")
- [Get schedules](https://developers.zoom.us/docs/api/phone/ "operation/get_schedule")
- [Get scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/get_scheduled_events")

### scheduler:read:admin

View scheduler

**Associated APIs:**

- [Get availability](https://developers.zoom.us/docs/api/phone/ "operation/get_availability")
- [Get scheduled event attendee](https://developers.zoom.us/docs/api/phone/ "operation/get_scheduled_event_attendee")
- [List team](https://developers.zoom.us/docs/api/phone/ "operation/Listteam")
- [Get schedules](https://developers.zoom.us/docs/api/phone/ "operation/get_schedule")
- [Get user](https://developers.zoom.us/docs/api/phone/ "operation/get_user")
- [Get scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/get_scheduled_events")
- [List schedules](https://developers.zoom.us/docs/api/phone/ "operation/list_schedules")
- [List scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/list_scheduled_events")
- [Report analytics](https://developers.zoom.us/docs/api/phone/ "operation/report_analytics")
- [get routing response](https://developers.zoom.us/docs/api/phone/ "operation/Getroutingresponse")
- [List availability](https://developers.zoom.us/docs/api/phone/ "operation/list_availability")

### scheduler:write

Manage scheduler

**Associated APIs:**

- [Create shares](https://developers.zoom.us/docs/api/phone/ "operation/create_shares")
- [Delete scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/delete_scheduled_events")
- [Patch schedules](https://developers.zoom.us/docs/api/phone/ "operation/patch_schedule")
- [Insert schedules](https://developers.zoom.us/docs/api/phone/ "operation/insert_schedule")
- [Patch scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/patch_scheduled_events")
- [Patch availability](https://developers.zoom.us/docs/api/phone/ "operation/patch_availability")
- [Insert availability](https://developers.zoom.us/docs/api/phone/ "operation/insert_availability")
- [Delete schedules](https://developers.zoom.us/docs/api/phone/ "operation/delete_schedules")
- [Delete availability](https://developers.zoom.us/docs/api/phone/ "operation/delete_availability")
- [Single use link](https://developers.zoom.us/docs/api/phone/ "operation/single_use_link")

### scheduler:write:admin

Manage scheduler

**Associated APIs:**

- [Insert availability](https://developers.zoom.us/docs/api/phone/ "operation/insert_availability")
- [Patch availability](https://developers.zoom.us/docs/api/phone/ "operation/patch_availability")
- [Delete availability](https://developers.zoom.us/docs/api/phone/ "operation/delete_availability")
- [Delete scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/delete_scheduled_events")
- [Single use link](https://developers.zoom.us/docs/api/phone/ "operation/single_use_link")
- [Delete schedules](https://developers.zoom.us/docs/api/phone/ "operation/delete_schedules")
- [Create shares](https://developers.zoom.us/docs/api/phone/ "operation/create_shares")
- [Insert schedules](https://developers.zoom.us/docs/api/phone/ "operation/insert_schedule")
- [Patch scheduled events](https://developers.zoom.us/docs/api/phone/ "operation/patch_scheduled_events")
- [Patch schedules](https://developers.zoom.us/docs/api/phone/ "operation/patch_schedule")

## Special

### app:deeplink:write

Generate an app deeplink

**Associated APIs:**

- [Generate an app deeplink](https://developers.zoom.us/docs/api/marketplace/ "operation/generateAppDeeplink")

### app:deeplink:write:admin

Generate an app deeplink

**Associated APIs:**

- [Generate an app deeplink](https://developers.zoom.us/docs/api/marketplace/ "operation/generateAppDeeplink")

## Special&ChatBot

### app:notification:read

View chat app notification

**Associated APIs:**

- [Send app notifications](https://developers.zoom.us/docs/api/marketplace/ "operation/Sendappnotifications")

### app:notification:write

View and Manage chat app notification

**Associated APIs:**

- [Send app notifications](https://developers.zoom.us/docs/api/marketplace/ "operation/Sendappnotifications")

## Survey Management

### survey:master

View survey information

**Associated APIs:**

- [Get survey info](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getSurveyInfo")
- [Get survey answers](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getSurveyAnswers")
- [Get survey instances](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getSurveyInstancesInfo")
- [Get surveys](https://developers.zoom.us/docs/api/accounts/ma/ "operation/getAccountSurveys")

### survey:read:admin

View survey information

**Associated APIs:**

- [Get survey answers](https://developers.zoom.us/docs/api/accounts/ "operation/getSurveyAnswers")
- [Get survey info](https://developers.zoom.us/docs/api/accounts/ "operation/getSurveyInfo")
- [Get survey instances](https://developers.zoom.us/docs/api/accounts/ "operation/getSurveyInstancesInfo")
- [Get surveys](https://developers.zoom.us/docs/api/accounts/ "operation/getAccountSurveys")

## TSP

### tsp:master

View and manage sub account's TSP account info

**Associated APIs:**

- [Set global dial-in URL for a TSP user](https://developers.zoom.us/docs/api/meetings/ma/ "operation/tspUrlUpdate")
- [Update a TSP account](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSPUpdate")
- [Delete a user's TSP account](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSPDelete")
- [Get account's TSP information](https://developers.zoom.us/docs/api/meetings/ma/ "operation/tsp")
- [Get a user's TSP account](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSP")
- [List user's TSP accounts](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSPs")
- [Update an account's TSP information](https://developers.zoom.us/docs/api/meetings/ma/ "operation/tspUpdate")
- [Add a user's TSP account](https://developers.zoom.us/docs/api/meetings/ma/ "operation/userTSPCreate")

### tsp:read

View your TSP account info

**Associated APIs:**

- [List user's TSP accounts](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPs")
- [Get a user's TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSP")

### tsp:read:admin

View TSP info

**Associated APIs:**

- [Get a user's TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSP")
- [List user's TSP accounts](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPs")
- [Get account's TSP information](https://developers.zoom.us/docs/api/meetings/ "operation/tsp")

### tsp:write

View and manage your TSP account info

**Associated APIs:**

- [Delete a user's TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPDelete")
- [Update a TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPUpdate")
- [Add a user's TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPCreate")
- [Set global dial-in URL for a TSP user](https://developers.zoom.us/docs/api/meetings/ "operation/tspUrlUpdate")

### tsp:write:admin

View and manage TSP info

**Associated APIs:**

- [Set global dial-in URL for a TSP user](https://developers.zoom.us/docs/api/meetings/ "operation/tspUrlUpdate")
- [Update an account's TSP information](https://developers.zoom.us/docs/api/meetings/ "operation/tspUpdate")
- [Delete a user's TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPDelete")
- [Add a user's TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPCreate")
- [Update a TSP account](https://developers.zoom.us/docs/api/meetings/ "operation/userTSPUpdate")

## Tasks

### tasks:delete

Delete user's task(s)

**Associated APIs:**

- [Delete a task](https://developers.zoom.us/docs/api/tasks/ "operation/deleteTask")

### tasks:delete:admin

Delete account's task(s)

**Associated APIs:**

- [Delete a task](https://developers.zoom.us/docs/api/tasks/ "operation/deleteTask")

### tasks:read

Get user’s task(s)

**Associated APIs:**

- [Get task details](https://developers.zoom.us/docs/api/tasks/ "operation/getTaskDetail")
- [List tasks](https://developers.zoom.us/docs/api/tasks/ "operation/getMyTasks")

### tasks:read:admin

Get account's task(s)

**Associated APIs:**

- [List tasks](https://developers.zoom.us/docs/api/tasks/ "operation/getMyTasks")
- [Get task details](https://developers.zoom.us/docs/api/tasks/ "operation/getTaskDetail")

### tasks:write

Update or trash tasks

**Associated APIs:**

- [Create a new task](https://developers.zoom.us/docs/api/tasks/ "operation/createTask")
- [Update task fields](https://developers.zoom.us/docs/api/tasks/ "operation/updateTask")

### tasks:write:admin

Management the account's task

**Associated APIs:**

- [Update task fields](https://developers.zoom.us/docs/api/tasks/ "operation/updateTask")

### tasks_assignee:read

View task's assignee(s)

**Associated APIs:**

- [Get assignees of a task](https://developers.zoom.us/docs/api/tasks/ "operation/GetAssigneesOfATask")

### tasks_assignee:read:admin

View account's task assignees

**Associated APIs:**

- [Get assignees of a task](https://developers.zoom.us/docs/api/tasks/ "operation/GetAssigneesOfATask")

### tasks_assignee:write

Add or remove task's assignee

**Associated APIs:**

- [Add assignees to a task](https://developers.zoom.us/docs/api/tasks/ "operation/addTasksAssignees")
- [Remove Assignee from task](https://developers.zoom.us/docs/api/tasks/ "operation/removeTaskAssignee")

### tasks_assignee:write:admin

Add or update task's assignees

**Associated APIs:**

- [Remove Assignee from task](https://developers.zoom.us/docs/api/tasks/ "operation/removeTaskAssignee")
- [Add assignees to a task](https://developers.zoom.us/docs/api/tasks/ "operation/addTasksAssignees")

### tasks_collaborator:read

View user's task collaborator information

**Associated APIs:**

- [Get collaborators of a task](https://developers.zoom.us/docs/api/tasks/ "operation/Getcollaboratorsofatask")

### tasks_collaborator:read:admin

View account's task collaborators

**Associated APIs:**

- [Get collaborators of a task](https://developers.zoom.us/docs/api/tasks/ "operation/Getcollaboratorsofatask")

### tasks_collaborator:write

Add or update task's collaborator

**Associated APIs:**

- [Remove collaborator from task](https://developers.zoom.us/docs/api/tasks/ "operation/removeTaskCollaborator")
- [Add collaborators to a task](https://developers.zoom.us/docs/api/tasks/ "operation/addTasksCollaborators")

### tasks_collaborator:write:admin

View and update account's task collaborator information

**Associated APIs:**

- [Remove collaborator from task](https://developers.zoom.us/docs/api/tasks/ "operation/removeTaskCollaborator")
- [Add collaborators to a task](https://developers.zoom.us/docs/api/tasks/ "operation/addTasksCollaborators")

### tasks_comment:read

Read user's task comment

**Associated APIs:**

- [Get a task's comments](https://developers.zoom.us/docs/api/tasks/ "operation/GetAV1TasksComment")

### tasks_comment:read:admin

View account's task comment

**Associated APIs:**

- [Get a task's comments](https://developers.zoom.us/docs/api/tasks/ "operation/GetAV1TasksComment")

### tasks_comment:write

Manage and view the user's task comments

**Associated APIs:**

- [Add a comment to task](https://developers.zoom.us/docs/api/tasks/ "operation/addComment")
- [Delete a task's comment](https://developers.zoom.us/docs/api/tasks/ "operation/DeleteTaskComment")

### tasks_comment:write:admin

View and manage account's task comment.

**Associated APIs:**

- [Delete a task's comment](https://developers.zoom.us/docs/api/tasks/ "operation/DeleteTaskComment")
- [Add a comment to task](https://developers.zoom.us/docs/api/tasks/ "operation/addComment")

## TrackingField

### tracking_fields:master

View and manage sub account user tracking fields

**Associated APIs:**

- [Update a tracking field](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldUpdate")
- [Get a tracking field](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldGet")
- [Create a tracking field](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldCreate")
- [List tracking fields](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldList")
- [Delete a tracking field](https://developers.zoom.us/docs/api/meetings/ma/ "operation/trackingfieldDelete")

### tracking_fields:read:admin

View all users' tracking fields

**Associated APIs:**

- [List tracking fields](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldList")
- [Get a tracking field](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldGet")

### tracking_fields:write:admin

View and manage all users' tracking fields

**Associated APIs:**

- [Create a tracking field](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldCreate")
- [Update a tracking field](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldUpdate")
- [Delete a tracking field](https://developers.zoom.us/docs/api/meetings/ "operation/trackingfieldDelete")

## User

### user:master

View and manage sub account's user information

**Associated APIs:**

- [Update user settings](https://developers.zoom.us/docs/api/users/ma/ "operation/userSettingsUpdate")
- [Delete user assistants](https://developers.zoom.us/docs/api/users/ma/ "operation/userAssistantsDelete")
- [Get user permissions](https://developers.zoom.us/docs/api/users/ma/ "operation/userPermission")
- [Update a user](https://developers.zoom.us/docs/api/users/ma/ "operation/userUpdate")
- [Get a user](https://developers.zoom.us/docs/api/users/ma/ "operation/user")
- [Revoke a user's SSO token](https://developers.zoom.us/docs/api/users/ma/ "operation/userSSOTokenDelete")
- [Delete a user assistant](https://developers.zoom.us/docs/api/users/ma/ "operation/userAssistantDelete")
- [Get user summary](https://developers.zoom.us/docs/api/users/ma/ "operation/userSummary")
- [List users](https://developers.zoom.us/docs/api/users/ma/ "operation/users")
- [Update a user's email](https://developers.zoom.us/docs/api/users/ma/ "operation/userEmailUpdate")
- [Delete a user](https://developers.zoom.us/docs/api/users/ma/ "operation/userDelete")
- [Delete a user's profile picture](https://developers.zoom.us/docs/api/users/ma/ "operation/userPictureDelete")
- [List user schedulers](https://developers.zoom.us/docs/api/users/ma/ "operation/userSchedulers")
- [Get user settings](https://developers.zoom.us/docs/api/users/ma/ "operation/userSettings")
- [Delete a scheduler](https://developers.zoom.us/docs/api/users/ma/ "operation/userSchedulerDelete")
- [Upload Virtual Background files](https://developers.zoom.us/docs/api/users/ma/ "operation/uploadVBuser")
- [Add assistants](https://developers.zoom.us/docs/api/users/ma/ "operation/userAssistantCreate")
- [Bulk update features for users](https://developers.zoom.us/docs/api/users/ma/ "operation/bulkUpdateFeature")
- [Upload a user's profile picture](https://developers.zoom.us/docs/api/users/ma/ "operation/userPicture")
- [Delete user schedulers](https://developers.zoom.us/docs/api/users/ma/ "operation/userSchedulersDelete")
- [Get a user's token](https://developers.zoom.us/docs/api/users/ma/ "operation/userToken")
- [Update user status](https://developers.zoom.us/docs/api/users/ma/ "operation/userStatus")
- [Delete Virtual Background files](https://developers.zoom.us/docs/api/users/ma/ "operation/delUserVB")
- [Create users](https://developers.zoom.us/docs/api/users/ma/ "operation/userCreate")
- [Update a user's password](https://developers.zoom.us/docs/api/users/ma/ "operation/userPassword")
- [List user assistants](https://developers.zoom.us/docs/api/users/ma/ "operation/userAssistants")
- [Switch a user's account](https://developers.zoom.us/docs/api/users/ma/ "operation/SwitchAUser'sAccount")

### user:read

View your user information

**Associated APIs:**

- [Check a user's PM room](https://developers.zoom.us/docs/api/users/ "operation/userVanityName")
- [Get user summary](https://developers.zoom.us/docs/api/users/ "operation/userSummary")
- [List users](https://developers.zoom.us/docs/api/users/ "operation/users")
- [Get a user presence status](https://developers.zoom.us/docs/api/users/ "operation/getUserPresenceStatus")
- [List user schedulers](https://developers.zoom.us/docs/api/users/ "operation/userSchedulers")
- [List a user's collaboration devices](https://developers.zoom.us/docs/api/users/ "operation/listCollaborationDevices")
- [Get meeting summary templates](https://developers.zoom.us/docs/api/users/ "operation/Getmeetingsummarytemplates")
- [Get a user](https://developers.zoom.us/docs/api/users/ "operation/user")
- [Check a user email](https://developers.zoom.us/docs/api/users/ "operation/userEmail")
- [Get user permissions](https://developers.zoom.us/docs/api/users/ "operation/userPermission")
- [Get user settings](https://developers.zoom.us/docs/api/users/ "operation/userSettings")
- [Get collaboration device detail](https://developers.zoom.us/docs/api/users/ "operation/getCollaborationDevice")
- [Get Meeting Template detail](https://developers.zoom.us/docs/api/users/ "operation/getUserMeetingTemplates")
- [List user assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistants")
- [Get a user's token](https://developers.zoom.us/docs/api/users/ "operation/userToken")

### user:read:admin

View all user information

**Associated APIs:**

- [Get a user's token](https://developers.zoom.us/docs/api/users/ "operation/userToken")
- [Get a user presence status](https://developers.zoom.us/docs/api/users/ "operation/getUserPresenceStatus")
- [List users](https://developers.zoom.us/docs/api/users/ "operation/users")
- [Get user settings](https://developers.zoom.us/docs/api/users/ "operation/userSettings")
- [Get collaboration device detail](https://developers.zoom.us/docs/api/users/ "operation/getCollaborationDevice")
- [Get a user](https://developers.zoom.us/docs/api/users/ "operation/user")
- [List a user's collaboration devices](https://developers.zoom.us/docs/api/users/ "operation/listCollaborationDevices")
- [List user assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistants")
- [List user schedulers](https://developers.zoom.us/docs/api/users/ "operation/userSchedulers")
- [Get user summary](https://developers.zoom.us/docs/api/users/ "operation/userSummary")
- [Get user permissions](https://developers.zoom.us/docs/api/users/ "operation/userPermission")
- [Get Meeting Template detail](https://developers.zoom.us/docs/api/users/ "operation/getUserMeetingTemplates")
- [Check a user's PM room](https://developers.zoom.us/docs/api/users/ "operation/userVanityName")
- [Get meeting summary templates](https://developers.zoom.us/docs/api/users/ "operation/Getmeetingsummarytemplates")
- [Check a user email](https://developers.zoom.us/docs/api/users/ "operation/userEmail")

### user:write

View and manage your user information

**Associated APIs:**

- [Update a user's presence status](https://developers.zoom.us/docs/api/users/ "operation/updatePresenceStatus")
- [List user assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistants")
- [Add assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistantCreate")
- [Get collaboration device detail](https://developers.zoom.us/docs/api/users/ "operation/getCollaborationDevice")
- [Delete a user assistant](https://developers.zoom.us/docs/api/users/ "operation/userAssistantDelete")
- [Get a user](https://developers.zoom.us/docs/api/users/ "operation/user")
- [Delete user assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistantsDelete")
- [Update a user's password](https://developers.zoom.us/docs/api/users/ "operation/userPassword")
- [Check a user's PM room](https://developers.zoom.us/docs/api/users/ "operation/userVanityName")
- [Create users](https://developers.zoom.us/docs/api/users/ "operation/userCreate")
- [Get a user's token](https://developers.zoom.us/docs/api/users/ "operation/userToken")
- [Bulk update features for users](https://developers.zoom.us/docs/api/users/ "operation/bulkUpdateFeature")
- [Delete Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/delUserVB")
- [Delete user schedulers](https://developers.zoom.us/docs/api/users/ "operation/userSchedulersDelete")
- [List users](https://developers.zoom.us/docs/api/users/ "operation/users")
- [Get user summary](https://developers.zoom.us/docs/api/users/ "operation/userSummary")
- [Update user status](https://developers.zoom.us/docs/api/users/ "operation/userStatus")
- [List a user's collaboration devices](https://developers.zoom.us/docs/api/users/ "operation/listCollaborationDevices")
- [Upload a user's profile picture](https://developers.zoom.us/docs/api/users/ "operation/userPicture")
- [Get user permissions](https://developers.zoom.us/docs/api/users/ "operation/userPermission")
- [List user schedulers](https://developers.zoom.us/docs/api/users/ "operation/userSchedulers")
- [Update user settings](https://developers.zoom.us/docs/api/users/ "operation/userSettingsUpdate")
- [Delete a user's profile picture](https://developers.zoom.us/docs/api/users/ "operation/userPictureDelete")
- [Check a user email](https://developers.zoom.us/docs/api/users/ "operation/userEmail")
- [Upload Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/uploadVBuser")
- [Delete a user](https://developers.zoom.us/docs/api/users/ "operation/userDelete")
- [Delete a scheduler](https://developers.zoom.us/docs/api/users/ "operation/userSchedulerDelete")
- [Get user settings](https://developers.zoom.us/docs/api/users/ "operation/userSettings")
- [Update a user](https://developers.zoom.us/docs/api/users/ "operation/userUpdate")
- [Revoke a user's SSO token](https://developers.zoom.us/docs/api/users/ "operation/userSSOTokenDelete")
- [Update a user's email](https://developers.zoom.us/docs/api/users/ "operation/userEmailUpdate")

### user:write:admin

View users information and manage users

**Associated APIs:**

- [List user assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistants")
- [Update a user's presence status](https://developers.zoom.us/docs/api/users/ "operation/updatePresenceStatus")
- [Delete a user's profile picture](https://developers.zoom.us/docs/api/users/ "operation/userPictureDelete")
- [Check a user email](https://developers.zoom.us/docs/api/users/ "operation/userEmail")
- [Create users](https://developers.zoom.us/docs/api/users/ "operation/userCreate")
- [Delete Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/delUserVB")
- [Get a user's token](https://developers.zoom.us/docs/api/users/ "operation/userToken")
- [Delete a user](https://developers.zoom.us/docs/api/users/ "operation/userDelete")
- [Delete a user assistant](https://developers.zoom.us/docs/api/users/ "operation/userAssistantDelete")
- [Check a user's PM room](https://developers.zoom.us/docs/api/users/ "operation/userVanityName")
- [Get user settings](https://developers.zoom.us/docs/api/users/ "operation/userSettings")
- [Delete user schedulers](https://developers.zoom.us/docs/api/users/ "operation/userSchedulersDelete")
- [Get user summary](https://developers.zoom.us/docs/api/users/ "operation/userSummary")
- [Update user status](https://developers.zoom.us/docs/api/users/ "operation/userStatus")
- [Update a user's email](https://developers.zoom.us/docs/api/users/ "operation/userEmailUpdate")
- [Update a user's password](https://developers.zoom.us/docs/api/users/ "operation/userPassword")
- [Bulk update features for users](https://developers.zoom.us/docs/api/users/ "operation/bulkUpdateFeature")
- [Revoke a user's SSO token](https://developers.zoom.us/docs/api/users/ "operation/userSSOTokenDelete")
- [Upload Virtual Background files](https://developers.zoom.us/docs/api/users/ "operation/uploadVBuser")
- [Get user permissions](https://developers.zoom.us/docs/api/users/ "operation/userPermission")
- [Update a user](https://developers.zoom.us/docs/api/users/ "operation/userUpdate")
- [Get collaboration device detail](https://developers.zoom.us/docs/api/users/ "operation/getCollaborationDevice")
- [Update user settings](https://developers.zoom.us/docs/api/users/ "operation/userSettingsUpdate")
- [Delete a scheduler](https://developers.zoom.us/docs/api/users/ "operation/userSchedulerDelete")
- [Delete user assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistantsDelete")
- [Add assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistantCreate")
- [List a user's collaboration devices](https://developers.zoom.us/docs/api/users/ "operation/listCollaborationDevices")
- [Get a user](https://developers.zoom.us/docs/api/users/ "operation/user")
- [List users](https://developers.zoom.us/docs/api/users/ "operation/users")
- [List user schedulers](https://developers.zoom.us/docs/api/users/ "operation/userSchedulers")
- [Upload a user's profile picture](https://developers.zoom.us/docs/api/users/ "operation/userPicture")

### user_info:read

View user info

**Associated APIs:**

- [Get a user](https://developers.zoom.us/docs/api/users/ "operation/user")

### user_profile

View your profile information

**Associated APIs:**

- [Get a user's token](https://developers.zoom.us/docs/api/users/ "operation/userToken")
- [List user schedulers](https://developers.zoom.us/docs/api/users/ "operation/userSchedulers")
- [Get user permissions](https://developers.zoom.us/docs/api/users/ "operation/userPermission")
- [Get a user](https://developers.zoom.us/docs/api/users/ "operation/user")
- [List user assistants](https://developers.zoom.us/docs/api/users/ "operation/userAssistants")

### user_zak:read

View user’s zak token

**Associated APIs:**

- [Get the user's ZAK](https://developers.zoom.us/docs/api/users/ "operation/userZak")

## Visitor Management

### visitor_management:read

View visitor management information

**Associated APIs:**

- [Get a list of visitors by location](https://developers.zoom.us/docs/api/rooms/ "operation/invitationList")
- [Invitation details by invitationID](https://developers.zoom.us/docs/api/rooms/ "operation/getInvitation")

### visitor_management:write

Update visitor management information

**Associated APIs:**

- [Delete an Invitation](https://developers.zoom.us/docs/api/rooms/ "operation/deleteInvitation")
- [Update an invitation](https://developers.zoom.us/docs/api/rooms/ "operation/updateInvitation")
- [Check in a visitor](https://developers.zoom.us/docs/api/rooms/ "operation/checkinVisitor")

### visitor_management:write:admin

Update visitor management information

**Associated APIs:**

- [Send an invitation](https://developers.zoom.us/docs/api/rooms/ "operation/createInvitation")

## Webinar

### webinar:master

View and manage sub account's user webinars

**Associated APIs:**

- [Get webinar tracking sources](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getTrackingSources")
- [Delete a webinar survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarSurveyDelete")
- [List past webinar instances](https://developers.zoom.us/docs/api/meetings/ma/ "operation/pastWebinars")
- [Remove all panelists](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPanelistsDelete")
- [Get a webinar poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPollGet")
- [Update a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ma/ "operation/updateWebinarBrandingNameTag")
- [Delete a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteWebinarBrandingWallpaper")
- [Set webinar's default branding virtual background](https://developers.zoom.us/docs/api/meetings/ma/ "operation/setWebinarBrandingVB")
- [Delete a webinar registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteWebinarRegistrant")
- [Get a webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinar")
- [List webinar templates](https://developers.zoom.us/docs/api/meetings/ma/ "operation/listWebinarTemplates")
- [Update a webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarUpdate")
- [Delete a webinar poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPollDelete")
- [Get webinar's session branding](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getWebinarBranding")
- [Upload a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ma/ "operation/uploadWebinarBrandingWallpaper")
- [Delete a webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarDelete")
- [Get webinar's token](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarToken")
- [Update a webinar survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarSurveyUpdate")
- [List webinars](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinars")
- [Add a webinar registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantCreate")
- [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantStatus")
- [Update a live stream](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarLiveStreamUpdate")
- [List a webinar's polls](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPolls")
- [Delete a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteWebinarBrandingNameTag")
- [Get a webinar survey](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarSurveyGet")
- [Create a webinar](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarCreate")
- [List webinar registrants](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrants")
- [Upload a webinar's branding virtual background](https://developers.zoom.us/docs/api/meetings/ma/ "operation/uploadWebinarBrandingVB")
- [Update registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantQuestionUpdate")
- [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ma/ "operation/addBatchWebinarRegistrants")
- [Get a webinar registrant](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantGet")
- [Add panelists](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPanelistCreate")
- [Remove a panelist](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPanelistDelete")
- [Update a webinar poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPollUpdate")
- [Create a webinar template](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarTemplateCreate")
- [List registration questions](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarRegistrantsQuestionsGet")
- [Create a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ma/ "operation/createWebinarBrandingNameTag")
- [Create webinar's invite links](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarInviteLinksCreate")
- [Update live stream status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarLiveStreamStatusUpdate")
- [Get webinar absentees](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarAbsentees")
- [List panelists](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPanelists")
- [Create a webinar's poll](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarPollCreate")
- [Delete a webinar's branding virtual backgrounds](https://developers.zoom.us/docs/api/meetings/ma/ "operation/deleteWebinarBrandingVB")
- [Get live stream details](https://developers.zoom.us/docs/api/meetings/ma/ "operation/getWebinarLiveStreamDetails")
- [Update webinar status](https://developers.zoom.us/docs/api/meetings/ma/ "operation/webinarStatus")

### webinar:read

View your webinars

**Associated APIs:**

- [Get webinar's token](https://developers.zoom.us/docs/api/meetings/ "operation/webinarToken")
- [Get a webinar registrant](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantGet")
- [List webinars](https://developers.zoom.us/docs/api/meetings/ "operation/webinars")
- [Get a webinar poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollGet")
- [Get a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinar")
- [Get webinar's session branding](https://developers.zoom.us/docs/api/meetings/ "operation/getWebinarBranding")
- [Get a webinar survey](https://developers.zoom.us/docs/api/meetings/ "operation/webinarSurveyGet")
- [Get webinar tracking sources](https://developers.zoom.us/docs/api/meetings/ "operation/getTrackingSources")
- [Get live stream details](https://developers.zoom.us/docs/api/meetings/ "operation/getWebinarLiveStreamDetails")
- [List webinar registrants](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrants")
- [List a webinar's polls](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPolls")
- [List webinar templates](https://developers.zoom.us/docs/api/meetings/ "operation/listWebinarTemplates")
- [List registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantsQuestionsGet")
- [List past webinar poll results](https://developers.zoom.us/docs/api/meetings/ "operation/listPastWebinarPollResults")
- [List webinar participants](https://developers.zoom.us/docs/api/meetings/ "operation/listWebinarParticipants")
- [List past webinar instances](https://developers.zoom.us/docs/api/meetings/ "operation/pastWebinars")
- [List panelists](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelists")
- [Get webinar absentees](https://developers.zoom.us/docs/api/meetings/ "operation/webinarAbsentees")
- [List Q&As of a past webinar](https://developers.zoom.us/docs/api/meetings/ "operation/listPastWebinarQA")

### webinar:read:admin

View all user Webinars

**Associated APIs:**

- [Get webinar's session branding](https://developers.zoom.us/docs/api/meetings/ "operation/getWebinarBranding")
- [List panelists](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelists")
- [List Q&As of a past webinar](https://developers.zoom.us/docs/api/meetings/ "operation/listPastWebinarQA")
- [Get webinar absentees](https://developers.zoom.us/docs/api/meetings/ "operation/webinarAbsentees")
- [List webinar participants](https://developers.zoom.us/docs/api/meetings/ "operation/listWebinarParticipants")
- [List registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantsQuestionsGet")
- [List webinar templates](https://developers.zoom.us/docs/api/meetings/ "operation/listWebinarTemplates")
- [List past webinar instances](https://developers.zoom.us/docs/api/meetings/ "operation/pastWebinars")
- [List a webinar's polls](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPolls")
- [Get a webinar survey](https://developers.zoom.us/docs/api/meetings/ "operation/webinarSurveyGet")
- [List webinar registrants](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrants")
- [Get a webinar poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollGet")
- [Get a webinar registrant](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantGet")
- [Get a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinar")
- [Get webinar tracking sources](https://developers.zoom.us/docs/api/meetings/ "operation/getTrackingSources")
- [List webinars](https://developers.zoom.us/docs/api/meetings/ "operation/webinars")
- [List past webinar poll results](https://developers.zoom.us/docs/api/meetings/ "operation/listPastWebinarPollResults")
- [Get live stream details](https://developers.zoom.us/docs/api/meetings/ "operation/getWebinarLiveStreamDetails")
- [Get webinar's token](https://developers.zoom.us/docs/api/meetings/ "operation/webinarToken")

### webinar:write

View and manage your webinars

**Associated APIs:**

- [Delete a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarBrandingWallpaper")
- [Update a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ "operation/updateWebinarBrandingNameTag")
- [Set webinar's default branding virtual background](https://developers.zoom.us/docs/api/meetings/ "operation/setWebinarBrandingVB")
- [Update a webinar poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollUpdate")
- [Create a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ "operation/createWebinarBrandingNameTag")
- [Add a webinar registrant](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantCreate")
- [Upload a webinar's branding virtual background](https://developers.zoom.us/docs/api/meetings/ "operation/uploadWebinarBrandingVB")
- [Remove all panelists](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelistsDelete")
- [Delete a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarBrandingNameTag")
- [Create webinar's invite links](https://developers.zoom.us/docs/api/meetings/ "operation/webinarInviteLinksCreate")
- [Update a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinarUpdate")
- [Delete a webinar poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollDelete")
- [Delete a webinar survey](https://developers.zoom.us/docs/api/meetings/ "operation/webinarSurveyDelete")
- [Add panelists](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelistCreate")
- [Update registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantQuestionUpdate")
- [Delete a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinarDelete")
- [Update a webinar survey](https://developers.zoom.us/docs/api/meetings/ "operation/webinarSurveyUpdate")
- [Update a live stream](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLiveStreamUpdate")
- [Remove a panelist](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelistDelete")
- [Create a webinar template](https://developers.zoom.us/docs/api/meetings/ "operation/webinarTemplateCreate")
- [Create a webinar's poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollCreate")
- [Create a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinarCreate")
- [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantStatus")
- [Upload a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ "operation/uploadWebinarBrandingWallpaper")
- [Update webinar status](https://developers.zoom.us/docs/api/meetings/ "operation/webinarStatus")
- [Delete a webinar's branding virtual backgrounds](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarBrandingVB")
- [Delete a live webinar message](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarChatMessageById")
- [Delete a webinar registrant](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarRegistrant")
- [Update live stream status](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLiveStreamStatusUpdate")
- [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ "operation/addBatchWebinarRegistrants")

### webinar:write:admin

View and manage all user Webinars

**Associated APIs:**

- [Remove all panelists](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelistsDelete")
- [Delete a webinar registrant](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarRegistrant")
- [Delete a webinar poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollDelete")
- [Delete a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarBrandingWallpaper")
- [Set webinar's default branding virtual background](https://developers.zoom.us/docs/api/meetings/ "operation/setWebinarBrandingVB")
- [Update live stream status](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLiveStreamStatusUpdate")
- [Delete a webinar survey](https://developers.zoom.us/docs/api/meetings/ "operation/webinarSurveyDelete")
- [Update a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinarUpdate")
- [Delete a webinar's branding virtual backgrounds](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarBrandingVB")
- [Create a webinar's poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollCreate")
- [Update webinar status](https://developers.zoom.us/docs/api/meetings/ "operation/webinarStatus")
- [Update registrant's status](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantStatus")
- [Upload a webinar's branding virtual background](https://developers.zoom.us/docs/api/meetings/ "operation/uploadWebinarBrandingVB")
- [Delete a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarBrandingNameTag")
- [Create a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinarCreate")
- [Create a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ "operation/createWebinarBrandingNameTag")
- [Delete a live webinar message](https://developers.zoom.us/docs/api/meetings/ "operation/deleteWebinarChatMessageById")
- [Create webinar's invite links](https://developers.zoom.us/docs/api/meetings/ "operation/webinarInviteLinksCreate")
- [Update registration questions](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantQuestionUpdate")
- [Perform batch registration](https://developers.zoom.us/docs/api/meetings/ "operation/addBatchWebinarRegistrants")
- [Add panelists](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelistCreate")
- [Update a webinar poll](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPollUpdate")
- [Remove a panelist](https://developers.zoom.us/docs/api/meetings/ "operation/webinarPanelistDelete")
- [Delete a webinar](https://developers.zoom.us/docs/api/meetings/ "operation/webinarDelete")
- [Update a webinar survey](https://developers.zoom.us/docs/api/meetings/ "operation/webinarSurveyUpdate")
- [Upload a webinar's branding wallpaper](https://developers.zoom.us/docs/api/meetings/ "operation/uploadWebinarBrandingWallpaper")
- [Create a webinar template](https://developers.zoom.us/docs/api/meetings/ "operation/webinarTemplateCreate")
- [Add a webinar registrant](https://developers.zoom.us/docs/api/meetings/ "operation/webinarRegistrantCreate")
- [Update a webinar's branding name tag](https://developers.zoom.us/docs/api/meetings/ "operation/updateWebinarBrandingNameTag")
- [Update a live stream](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLiveStreamUpdate")

### webinar:write:admin:sip_dialing

Get CRC dial string with passcode

**Associated APIs:**

- [Get a webinar SIP URI with passcode](https://developers.zoom.us/docs/api/meetings/ "operation/getWebinarSipDialingWithPasscode")

### webinar:write:sip_dialing

Get CRC dial string with passcode

**Associated APIs:**

- [Get a webinar SIP URI with passcode](https://developers.zoom.us/docs/api/meetings/ "operation/getWebinarSipDialingWithPasscode")

### webinar_token:read:admin:live_streaming

View live streaming webinar token information

**Associated APIs:**

- [Get a webinar's join token for live streaming](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLiveStreamingJoinToken")

### webinar_token:read:admin:local_archiving

View local archiving webinar token information

**Associated APIs:**

- [Get a webinar's archive token for local archiving](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLocalArchivingArchiveToken")

### webinar_token:read:admin:local_recording

This scope allows an app to view an account's users' local recording webinar token information

**Associated APIs:**

- [Get a webinar's join token for local recording](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLocalRecordingJoinToken")

### webinar_token:read:live_streaming

View live streaming webinar token information

**Associated APIs:**

- [Get a webinar's join token for live streaming](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLiveStreamingJoinToken")

### webinar_token:read:local_recording

This scope allows an app to view a user's local recording webinar token information

**Associated APIs:**

- [Get a webinar's join token for local recording](https://developers.zoom.us/docs/api/meetings/ "operation/webinarLocalRecordingJoinToken")

## Whiteboard

### whiteboard:read

Get my whiteboard(s)

**Associated APIs:**

- [List all whiteboards](https://developers.zoom.us/docs/api/whiteboard/ "operation/ListWhiteboards")
- [Get a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/GetAWhiteboard")

### whiteboard:read:admin

Get account’s whiteboard(s)

**Associated APIs:**

- [List all whiteboards](https://developers.zoom.us/docs/api/whiteboard/ "operation/ListWhiteboards")
- [Get a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/GetAWhiteboard")

### whiteboard:write

Update or trash my whiteboard

**Associated APIs:**

- [Delete a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/DeleteAWhiteboard")
- [Create a new whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/newWhiteboardCreate")

### whiteboard:write:admin

Update or trash my whiteboard

**Associated APIs:**

- [Update whiteboard basic information](https://developers.zoom.us/docs/api/whiteboard/ "operation/UpdateAWhiteboardMetadata")
- [Delete a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/DeleteAWhiteboard")

### whiteboard_collaborator:read:admin

View account's whiteboard collaborator information

**Associated APIs:**

- [Get collaborators of a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/GetAWhiteboardCollaborator")

### whiteboard_collaborator:write:admin

View and manage account's whiteboard collaborator information

**Associated APIs:**

- [Update whiteboard collaborators](https://developers.zoom.us/docs/api/whiteboard/ "operation/UpdateAWhiteboardCollaborator")
- [Share a whiteboard to new users or team chat channels.](https://developers.zoom.us/docs/api/whiteboard/ "operation/AddAWhiteboardCollaborator")
- [Remove the collaborator from a whiteboard](https://developers.zoom.us/docs/api/whiteboard/ "operation/DeleteAWhiteboardCollaborator")

### whiteboard_content:read

View and export whiteboard content

**Associated APIs:**

- [Download Whiteboards activity file](https://developers.zoom.us/docs/api/whiteboard/ "operation/Downloadwhiteboardsactivityfile")
- [Get whiteboard export generation status](https://developers.zoom.us/docs/api/whiteboard/ "operation/Getwhiteboardexportdatagenerationstatus")
- [List whiteboards sessions](https://developers.zoom.us/docs/api/whiteboard/ "operation/Createwhiteboardsarchivefiles")
- [Download whiteboard export](https://developers.zoom.us/docs/api/whiteboard/ "operation/Downloadwhiteboardexport")
- [List whiteboard sessions activities](https://developers.zoom.us/docs/api/whiteboard/ "operation/Listwhiteboardsessionsarchivedfiles")

### whiteboard_content:read:admin

View and export account’s whiteboard(s) content

**Associated APIs:**

- [List whiteboards sessions](https://developers.zoom.us/docs/api/whiteboard/ "operation/Createwhiteboardsarchivefiles")
- [Download Whiteboards activity file](https://developers.zoom.us/docs/api/whiteboard/ "operation/Downloadwhiteboardsactivityfile")
- [Download whiteboard export](https://developers.zoom.us/docs/api/whiteboard/ "operation/Downloadwhiteboardexport")
- [List whiteboard sessions activities](https://developers.zoom.us/docs/api/whiteboard/ "operation/Listwhiteboardsessionsarchivedfiles")
- [Get whiteboard export generation status](https://developers.zoom.us/docs/api/whiteboard/ "operation/Getwhiteboardexportdatagenerationstatus")

### whiteboard_export:write

Create my whiteboard export data

**Associated APIs:**

- [Create whiteboard export](https://developers.zoom.us/docs/api/whiteboard/ "operation/Createwhiteboardsexport")

### whiteboard_export:write:admin

Create account's whiteboard export data

**Associated APIs:**

- [Create whiteboard export](https://developers.zoom.us/docs/api/whiteboard/ "operation/Createwhiteboardsexport")

### whiteboard_file:read

View whiteboard file information

**Associated APIs:**

- [Download Imported Whiteboard File](https://developers.zoom.us/docs/api/whiteboard/ "operation/Downloadembeddedwhiteboardfile")

### whiteboard_file:read:admin

View whiteboard file information

**Associated APIs:**

- [Download Imported Whiteboard File](https://developers.zoom.us/docs/api/whiteboard/ "operation/Downloadembeddedwhiteboardfile")

### whiteboard_file:write

View and manage whiteboard file informanation

**Associated APIs:**

- [Upload file for whiteboard import](https://developers.zoom.us/docs/api/whiteboard/ "operation/Uploadfileforwhiteboardimport")

### whiteboard_file:write:admin

View and manage account's whiteboard file information

**Associated APIs:**

- [Upload file for whiteboard import](https://developers.zoom.us/docs/api/whiteboard/ "operation/Uploadfileforwhiteboardimport")

### whiteboard_import:read

View user's whiteboard import information

**Associated APIs:**

- [Get whiteboard import status](https://developers.zoom.us/docs/api/whiteboard/ "operation/GetWhiteboardimportstatus")

### whiteboard_import:read:admin

View account's whiteboard import information

**Associated APIs:**

- [Get whiteboard import status](https://developers.zoom.us/docs/api/whiteboard/ "operation/GetWhiteboardimportstatus")

### whiteboard_import:write

View and manage user's whiteboard import information

**Associated APIs:**

- [Create a new whiteboard by import](https://developers.zoom.us/docs/api/whiteboard/ "operation/CreateWhiteboardImport")

### whiteboard_import:write:admin

view and manage account's whiteboard import information

**Associated APIs:**

- [Create a new whiteboard by import](https://developers.zoom.us/docs/api/whiteboard/ "operation/CreateWhiteboardImport")

### whiteboard_project:read

View user's project information

**Associated APIs:**

- [Get a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Getaproject")
- [List all projects](https://developers.zoom.us/docs/api/whiteboard/ "operation/Listallprojects")

### whiteboard_project:read:admin

View account's project information

**Associated APIs:**

- [List all projects](https://developers.zoom.us/docs/api/whiteboard/ "operation/Listallprojects")
- [Get a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Getaproject")

### whiteboard_project:write

View and manage user's project information

**Associated APIs:**

- [Update project basic information](https://developers.zoom.us/docs/api/whiteboard/ "operation/Updateproject")
- [Move whiteboards to a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Movewhiteboardstoproject")
- [Create a new project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Createproject")
- [Remove whiteboards from a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Removewhiteboardsfromaproject")
- [Delete a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Deleteproject")

### whiteboard_project:write:admin

View and manage account's project information

**Associated APIs:**

- [Update project basic information](https://developers.zoom.us/docs/api/whiteboard/ "operation/Updateproject")
- [Remove whiteboards from a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Removewhiteboardsfromaproject")
- [Delete a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Deleteproject")
- [Create a new project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Createproject")
- [Move whiteboards to a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Movewhiteboardstoproject")

### whiteboard_project_collaborator:read

View user's project collaborator information

**Associated APIs:**

- [Get collaborators of a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Getcollaboratorsofaproject")

### whiteboard_project_collaborator:read:admin

View account's project collaborator information

**Associated APIs:**

- [Get collaborators of a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Getcollaboratorsofaproject")

### whiteboard_project_collaborator:write

View and update user's project collaborator information

**Associated APIs:**

- [Share a project to new users](https://developers.zoom.us/docs/api/whiteboard/ "operation/Shareaprojecttonewusers")
- [Update project collaborators](https://developers.zoom.us/docs/api/whiteboard/ "operation/Updateprojectcollaborators")
- [Remove the collaborator from a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Removethecollaboratorfromaproject")

### whiteboard_project_collaborator:write:admin

View and update account's project collaborator information

**Associated APIs:**

- [Share a project to new users](https://developers.zoom.us/docs/api/whiteboard/ "operation/Shareaprojecttonewusers")
- [Remove the collaborator from a project](https://developers.zoom.us/docs/api/whiteboard/ "operation/Removethecollaboratorfromaproject")
- [Update project collaborators](https://developers.zoom.us/docs/api/whiteboard/ "operation/Updateprojectcollaborators")

### whiteboard_share_setting:write

View and manage your whiteboard sharing settings

**Associated APIs:**

- [Update whiteboard share setting](https://developers.zoom.us/docs/api/whiteboard/ "operation/UpdateAWhiteboardShareSetting")

### whiteboard_share_setting:write:admin

View and manage account's whiteboard sharing settings

**Associated APIs:**

- [Update whiteboard share setting](https://developers.zoom.us/docs/api/whiteboard/ "operation/UpdateAWhiteboardShareSetting")

## Workspace

### workspace:read

View workspace reservation information

**Associated APIs:**

- [Get a workspace location floor map](https://developers.zoom.us/docs/api/rooms/ "operation/Getlocationfloormap")
- [Get a location's hot desk usage](https://developers.zoom.us/docs/api/rooms/ "operation/getHotDeskUsage")
- [Get a workspace reservation by reservationId](https://developers.zoom.us/docs/api/rooms/ "operation/GETGetaworkspacereservationbyreservationID")
- [List workspace additional information with time range](https://developers.zoom.us/docs/api/rooms/ "operation/Getaworkspaceadditionalenhancements")
- [Get a desk assignment](https://developers.zoom.us/docs/api/rooms/ "operation/Getadeskassignment")
- [Get a workspace's reservations](https://developers.zoom.us/docs/api/rooms/ "operation/listReservations")
- [List workspaces](https://developers.zoom.us/docs/api/rooms/ "operation/listWorkspaces")

### workspace:read:admin

View workspace reservation information for the account

**Associated APIs:**

- [Get a user's workspace's reservations](https://developers.zoom.us/docs/api/rooms/ "operation/userListReservations")
- [List workspaces](https://developers.zoom.us/docs/api/rooms/ "operation/listWorkspaces")
- [Get Workspace Calendar Free/Busy Event](https://developers.zoom.us/docs/api/rooms/ "operation/GetWorkspaceCalendarFree/BusyEvent")
- [Get a workspace](https://developers.zoom.us/docs/api/rooms/ "operation/getWorkspace")
- [Get a workspace QR code](https://developers.zoom.us/docs/api/rooms/ "operation/getWorkspaceQRCode")
- [Get a workspace asset](https://developers.zoom.us/docs/api/rooms/ "operation/get_workspace_asset")
- [Get a workspace reservation by reservationId](https://developers.zoom.us/docs/api/rooms/ "operation/GETGetaworkspacereservationbyreservationID")
- [Get a desk assignment](https://developers.zoom.us/docs/api/rooms/ "operation/Getadeskassignment")
- [List workspace additional information with time range](https://developers.zoom.us/docs/api/rooms/ "operation/Getaworkspaceadditionalenhancements")
- [List released workspaces by timeout](https://developers.zoom.us/docs/api/rooms/ "operation/getWorksapceReservationReleaseInof")
- [Get a workspace's reservations](https://developers.zoom.us/docs/api/rooms/ "operation/listReservations")
- [Get all workspace assets](https://developers.zoom.us/docs/api/rooms/ "operation/Getallworkspaceassets")
- [Get a location's hot desk usage](https://developers.zoom.us/docs/api/rooms/ "operation/getHotDeskUsage")
- [List workspace reservation questionnaires](https://developers.zoom.us/docs/api/rooms/ "operation/Listworkspacereservationquestionnaires")

### workspace:write

Edit workspace reservation information

**Associated APIs:**

- [Update workspace settings](https://developers.zoom.us/docs/api/rooms/ "operation/updateWorkspaceSettings")
- [Delete a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/deleteReservation")
- [Update a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/updateReservation")
- [Create a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/createReservation")

### workspace:write:admin

Edit workspace reservation information for the account

**Associated APIs:**

- [Delete Workspace floor map](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteWorkspaceFloorMap")
- [Update a workspace](https://developers.zoom.us/docs/api/rooms/ "operation/updateWorkspace")
- [Update a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/updateReservation")
- [Create a workspace asset](https://developers.zoom.us/docs/api/rooms/ "operation/AddaWorkspaceasset")
- [Delete a workspace asset](https://developers.zoom.us/docs/api/rooms/ "operation/DeleteaWorkspaceasset")
- [Delete a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/deleteReservation")
- [Set Workspace Calendar Free/Busy Event](https://developers.zoom.us/docs/api/rooms/ "operation/SetCalendarFree/BusyEvent")
- [Create a workspace](https://developers.zoom.us/docs/api/rooms/ "operation/createWorkspace")
- [Add or Update a Workspace floor map](https://developers.zoom.us/docs/api/rooms/ "operation/AddOrUpdateAWorkspaceFloorMap")
- [Edit a workspace asset](https://developers.zoom.us/docs/api/rooms/ "operation/PatchWorkspaceasset")
- [Delete a workspace](https://developers.zoom.us/docs/api/rooms/ "operation/deleteWorkspace")
- [Delete a desk assignment](https://developers.zoom.us/docs/api/rooms/ "operation/Deleteadeskassignment")
- [Create a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/createReservation")
- [Check in/out of a reservation](https://developers.zoom.us/docs/api/rooms/ "operation/reservationEvent")
- [Update workspace settings](https://developers.zoom.us/docs/api/rooms/ "operation/updateWorkspaceSettings")
- [Set a desk assignment](https://developers.zoom.us/docs/api/rooms/ "operation/setADeskAssignment")

## Zoom AIC

### aic_archive:read:admin

View all user's AIC archive files

## Zoom Account

### data_request:read:admin

Allows viewing and downloading data request information

**Associated APIs:**

- [Get download link for data access request file](https://developers.zoom.us/docs/api/accounts/ "operation/DownloadfilesfromDataRequest")
- [List data request history](https://developers.zoom.us/docs/api/accounts/ "operation/GetDataRequestsHistory")
- [List downloadable files for export data request](https://developers.zoom.us/docs/api/accounts/ "operation/GetDownloadableFilesforDataRequest")

### data_request:write:admin

Allows creation and modification of data requests

**Associated APIs:**

- [Create data (export/deletion) request](https://developers.zoom.us/docs/api/accounts/ "operation/CreateDataAccessRequest")
- [List downloadable files for export data request](https://developers.zoom.us/docs/api/accounts/ "operation/GetDownloadableFilesforDataRequest")
- [Get download link for data access request file](https://developers.zoom.us/docs/api/accounts/ "operation/DownloadfilesfromDataRequest")
- [List data request history](https://developers.zoom.us/docs/api/accounts/ "operation/GetDataRequestsHistory")
- [Cancel data deletion request](https://developers.zoom.us/docs/api/accounts/ "operation/CancelDataRequest")

## Zoom Auto Dialer

### dialer:read:admin

View Dialer

### dialer:write:admin

Manage Dialer

## Zoom Clips

### clips:read:master

view your subAccount clips info

**Associated APIs:**

- [List all clips](https://developers.zoom.us/docs/api/clips/ma/ "operation/GetUserClips")

## Zoom Docs

### docs:read

Get basic info of the file

**Associated APIs:**

- [Get metadata of a file](https://developers.zoom.us/docs/api/canvas/ "operation/QueryFileMetadata")
- [List all children of a file](https://developers.zoom.us/docs/api/canvas/ "operation/ListAllChildren")

### docs:write

Edit basic info of a file

**Associated APIs:**

- [Create a new file](https://developers.zoom.us/docs/api/canvas/ "operation/CreateDoc")
- [Modify metadata of a file](https://developers.zoom.us/docs/api/canvas/ "operation/ModifyMetadata")

## Zoom Events

### zoom_events_access_links:read

View event's Access Link

**Associated APIs:**

- [Get event access link](https://developers.zoom.us/docs/api/events/ "operation/GetEventAccessLink")
- [List event access links](https://developers.zoom.us/docs/api/events/ "operation/getEventAccessLinks")

### zoom_events_access_links:read:admin

View event's Access Link

**Associated APIs:**

- [Get event access link](https://developers.zoom.us/docs/api/events/ "operation/GetEventAccessLink")
- [List event access links](https://developers.zoom.us/docs/api/events/ "operation/getEventAccessLinks")

### zoom_events_access_links:write

View and Manage Zoom Event's access links

**Associated APIs:**

- [Create event access link](https://developers.zoom.us/docs/api/events/ "operation/createEventAccessLink")
- [Update event access](https://developers.zoom.us/docs/api/events/ "operation/updateEventAccess")
- [Delete event access link](https://developers.zoom.us/docs/api/events/ "operation/deleteEventAccessLink")

### zoom_events_access_links:write:admin

View and Manage Zoom Event's access links

**Associated APIs:**

- [Create event access link](https://developers.zoom.us/docs/api/events/ "operation/createEventAccessLink")
- [Update event access](https://developers.zoom.us/docs/api/events/ "operation/updateEventAccess")
- [Delete event access link](https://developers.zoom.us/docs/api/events/ "operation/deleteEventAccessLink")

### zoom_events_attendee_actions:read

View attendee actions performed by host for an event/session

**Associated APIs:**

- [List session attendee actions](https://developers.zoom.us/docs/api/events/ "operation/ListSessionAttendeeActions")
- [List event attendee actions](https://developers.zoom.us/docs/api/events/ "operation/ListEventAttendeeActions")

### zoom_events_attendee_actions:read:admin

View attendee actions performed by host for an event/session

**Associated APIs:**

- [List event attendee actions](https://developers.zoom.us/docs/api/events/ "operation/ListEventAttendeeActions")
- [List session attendee actions](https://developers.zoom.us/docs/api/events/ "operation/ListSessionAttendeeActions")

### zoom_events_attendee_actions:write

View and manage attendee actions performed by host for an event/session

**Associated APIs:**

- [Update event attendee actions](https://developers.zoom.us/docs/api/events/ "operation/UpdateEventAttendeeActions")
- [Update session attendee actions](https://developers.zoom.us/docs/api/events/ "operation/UpdateSessionAttendeeActions")

### zoom_events_attendee_actions:write:admin

View and manage attendee actions performed by host for an event/session

**Associated APIs:**

- [Update session attendee actions](https://developers.zoom.us/docs/api/events/ "operation/UpdateSessionAttendeeActions")
- [Update event attendee actions](https://developers.zoom.us/docs/api/events/ "operation/UpdateEventAttendeeActions")

### zoom_events_basic:read

View your Zoom events

**Associated APIs:**

- [List events](https://developers.zoom.us/docs/api/events/ "operation/getEvents")
- [Get an event](https://developers.zoom.us/docs/api/events/ "operation/getEventInfo")

### zoom_events_basic:read:admin

View all events information

**Associated APIs:**

- [Get an event](https://developers.zoom.us/docs/api/events/ "operation/getEventInfo")
- [List events](https://developers.zoom.us/docs/api/events/ "operation/getEvents")

### zoom_events_basic:write

Manage your Zoom events

**Associated APIs:**

- [Delete an event](https://developers.zoom.us/docs/api/events/ "operation/deleteEvent")
- [Event actions](https://developers.zoom.us/docs/api/events/ "operation/EventActions")
- [Update an event](https://developers.zoom.us/docs/api/events/ "operation/updateEvent")
- [Create an event](https://developers.zoom.us/docs/api/events/ "operation/createEvent")

### zoom_events_basic:write:admin

View and manage events information

**Associated APIs:**

- [Update an event](https://developers.zoom.us/docs/api/events/ "operation/updateEvent")
- [Create an event](https://developers.zoom.us/docs/api/events/ "operation/createEvent")
- [Event actions](https://developers.zoom.us/docs/api/events/ "operation/EventActions")
- [Delete an event](https://developers.zoom.us/docs/api/events/ "operation/deleteEvent")

### zoom_events_coeditor:write

View and manage coeditor information

**Associated APIs:**

- [Add or remove event co-editors](https://developers.zoom.us/docs/api/events/ "operation/coeditoractions")

### zoom_events_coeditor:write:admin

View and manage coeditor information

**Associated APIs:**

- [Add or remove event co-editors](https://developers.zoom.us/docs/api/events/ "operation/coeditoractions")

### zoom_events_coeditors:read

View Zoom event coeditors information

**Associated APIs:**

- [List coeditors](https://developers.zoom.us/docs/api/events/ "operation/getCoEditors")

### zoom_events_coeditors:read:admin

View Zoom events coeditor information

**Associated APIs:**

- [List coeditors](https://developers.zoom.us/docs/api/events/ "operation/getCoEditors")

### zoom_events_email:read

View emails for an event

**Associated APIs:**

- [List event email types](https://developers.zoom.us/docs/api/events/ "operation/listEmailTypes")
- [List event emails sent status](https://developers.zoom.us/docs/api/events/ "operation/listEmailSentStatuses")

### zoom_events_email:read:admin

View emails for an event

**Associated APIs:**

- [List event email types](https://developers.zoom.us/docs/api/events/ "operation/listEmailTypes")
- [List event emails sent status](https://developers.zoom.us/docs/api/events/ "operation/listEmailSentStatuses")

### zoom_events_exhibitors:read

View exhibitor information for an event

**Associated APIs:**

- [Get an exhibitor](https://developers.zoom.us/docs/api/events/ "operation/getExhibitorInfo")
- [List sponsor tiers](https://developers.zoom.us/docs/api/events/ "operation/ListSponsorTiers")
- [List exhibitors](https://developers.zoom.us/docs/api/events/ "operation/getExhibitors")

### zoom_events_exhibitors:read:admin

View exhibitor information for an event

**Associated APIs:**

- [Get an exhibitor](https://developers.zoom.us/docs/api/events/ "operation/getExhibitorInfo")
- [List sponsor tiers](https://developers.zoom.us/docs/api/events/ "operation/ListSponsorTiers")
- [List exhibitors](https://developers.zoom.us/docs/api/events/ "operation/getExhibitors")

### zoom_events_exhibitors:write

View and manage exhibitor information for an event

**Associated APIs:**

- [Create an exhibitor](https://developers.zoom.us/docs/api/events/ "operation/createExhibitor")
- [Delete an exhibitor](https://developers.zoom.us/docs/api/events/ "operation/deleteExhibitor")
- [Update exhibitor for an event](https://developers.zoom.us/docs/api/events/ "operation/updateExhibitor")

### zoom_events_exhibitors:write:admin

View and manage exhibitor information for an event

**Associated APIs:**

- [Create an exhibitor](https://developers.zoom.us/docs/api/events/ "operation/createExhibitor")
- [Update exhibitor for an event](https://developers.zoom.us/docs/api/events/ "operation/updateExhibitor")
- [Delete an exhibitor](https://developers.zoom.us/docs/api/events/ "operation/deleteExhibitor")

### zoom_events_file:write

zoom events file upload

**Associated APIs:**

- [Upload events file](https://developers.zoom.us/docs/api/events/ "operation/uploadEventFile")
- [Upload events multipart files](https://developers.zoom.us/docs/api/events/ "operation/uploadMultipartEventFile")
- [Initiate and complete the multipart file upload](https://developers.zoom.us/docs/api/events/ "operation/initiateAndCompleteAEventMultipartUpload.")

### zoom_events_file:write:admin

zoom events file upload account level

**Associated APIs:**

- [Upload events file](https://developers.zoom.us/docs/api/events/ "operation/uploadEventFile")
- [Upload events multipart files](https://developers.zoom.us/docs/api/events/ "operation/uploadMultipartEventFile")
- [Initiate and complete the multipart file upload](https://developers.zoom.us/docs/api/events/ "operation/initiateAndCompleteAEventMultipartUpload.")

### zoom_events_hub:write

Update Zoom Events hub configuration

**Associated APIs:**

- [Creates a new hub host](https://developers.zoom.us/docs/api/events/ "operation/createHubHost")
- [Remove hub host](https://developers.zoom.us/docs/api/events/ "operation/deleteHubHost")

### zoom_events_hub:write:admin

Update Zoom Events hub information

**Associated APIs:**

- [Remove hub host](https://developers.zoom.us/docs/api/events/ "operation/deleteHubHost")
- [Creates a new hub host](https://developers.zoom.us/docs/api/events/ "operation/createHubHost")

### zoom_events_hubs:read

View all hubs information

**Associated APIs:**

- [List hubs](https://developers.zoom.us/docs/api/events/ "operation/getHubList")
- [List hub Hosts](https://developers.zoom.us/docs/api/events/ "operation/gethubhostList")
- [List hub videos](https://developers.zoom.us/docs/api/events/ "operation/ListHubVideos")

### zoom_events_hubs:read:admin

View all hubs information

**Associated APIs:**

- [List hubs](https://developers.zoom.us/docs/api/events/ "operation/getHubList")
- [List hub videos](https://developers.zoom.us/docs/api/events/ "operation/ListHubVideos")
- [List hub Hosts](https://developers.zoom.us/docs/api/events/ "operation/gethubhostList")

### zoom_events_registrants:read

View event registrants information

**Associated APIs:**

- [List session attendees](https://developers.zoom.us/docs/api/events/ "operation/getSessionAttendeeList")
- [List registrants](https://developers.zoom.us/docs/api/events/ "operation/getRegistrants")

### zoom_events_registrants:read:admin

View event registrants information

**Associated APIs:**

- [List registrants](https://developers.zoom.us/docs/api/events/ "operation/getRegistrants")
- [List session attendees](https://developers.zoom.us/docs/api/events/ "operation/getSessionAttendeeList")

### zoom_events_reports:read

View Zoom events report

**Associated APIs:**

- [Get session attendance report](https://developers.zoom.us/docs/api/events/ "operation/SessionAttendanceReport")
- [Get custom report](https://developers.zoom.us/docs/api/events/ "operation/getCustomEventReport")
- [Get chat transcripts report](https://developers.zoom.us/docs/api/events/ "operation/ChatTranscriptsReport")
- [Get event survey report](https://developers.zoom.us/docs/api/events/ "operation/EventSurveyReportApi")
- [Get event attendance (Live or Lobby) report](https://developers.zoom.us/docs/api/events/ "operation/EventAttendanceReport")
- [Get event registrations report](https://developers.zoom.us/docs/api/events/ "operation/EventRegistrationsReport")

### zoom_events_reports:read:admin

View Zoom events reports

**Associated APIs:**

- [Get event registrations report](https://developers.zoom.us/docs/api/events/ "operation/EventRegistrationsReport")
- [Get chat transcripts report](https://developers.zoom.us/docs/api/events/ "operation/ChatTranscriptsReport")
- [Get event survey report](https://developers.zoom.us/docs/api/events/ "operation/EventSurveyReportApi")
- [Get custom report](https://developers.zoom.us/docs/api/events/ "operation/getCustomEventReport")
- [Get event attendance (Live or Lobby) report](https://developers.zoom.us/docs/api/events/ "operation/EventAttendanceReport")
- [Get session attendance report](https://developers.zoom.us/docs/api/events/ "operation/SessionAttendanceReport")

### zoom_events_sessions:read

View event session information

**Associated APIs:**

- [List session reservations](https://developers.zoom.us/docs/api/events/ "operation/ListSessionReservations")
- [Get ticket session join token by Event ID and Session ID](https://developers.zoom.us/docs/api/events/ "operation/getSessionJoinToken")
- [List session interpreters](https://developers.zoom.us/docs/api/events/ "operation/getSessionInterpreterList")
- [Get the session information](https://developers.zoom.us/docs/api/events/ "operation/getEventSessionInfo")
- [List sessions](https://developers.zoom.us/docs/api/events/ "operation/getEventSessionList")
- [List session polls](https://developers.zoom.us/docs/api/events/ "operation/getSessionPolls")
- [Get session livestream configuration](https://developers.zoom.us/docs/api/events/ "operation/getSessionLivestreamConfiguration")

### zoom_events_sessions:read:admin

View event session information

**Associated APIs:**

- [Get session livestream configuration](https://developers.zoom.us/docs/api/events/ "operation/getSessionLivestreamConfiguration")
- [Get ticket session join token by Event ID and Session ID](https://developers.zoom.us/docs/api/events/ "operation/getSessionJoinToken")
- [List session interpreters](https://developers.zoom.us/docs/api/events/ "operation/getSessionInterpreterList")
- [List session polls](https://developers.zoom.us/docs/api/events/ "operation/getSessionPolls")
- [Get the session information](https://developers.zoom.us/docs/api/events/ "operation/getEventSessionInfo")
- [List session reservations](https://developers.zoom.us/docs/api/events/ "operation/ListSessionReservations")
- [List sessions](https://developers.zoom.us/docs/api/events/ "operation/getEventSessionList")

### zoom_events_sessions:write

View and manage event session information

**Associated APIs:**

- [Create or update session polls](https://developers.zoom.us/docs/api/events/ "operation/updateSessionPolls")
- [Update a session](https://developers.zoom.us/docs/api/events/ "operation/updateEventSession")
- [Add session reservations](https://developers.zoom.us/docs/api/events/ "operation/AddSessionReservations")
- [Delete session reservations](https://developers.zoom.us/docs/api/events/ "operation/DeleteSessionReservations")
- [Update session livestream configuration](https://developers.zoom.us/docs/api/events/ "operation/UpdateSessionLivestreamConfiguration")
- [Delete a session](https://developers.zoom.us/docs/api/events/ "operation/deleteEventSession")
- [Create a session](https://developers.zoom.us/docs/api/events/ "operation/createEventSession")
- [Create or update session interpreters](https://developers.zoom.us/docs/api/events/ "operation/updateSessionInterpreters")

### zoom_events_sessions:write:admin

View and manage event session information

**Associated APIs:**

- [Create or update session polls](https://developers.zoom.us/docs/api/events/ "operation/updateSessionPolls")
- [Add session reservations](https://developers.zoom.us/docs/api/events/ "operation/AddSessionReservations")
- [Delete a session](https://developers.zoom.us/docs/api/events/ "operation/deleteEventSession")
- [Create a session](https://developers.zoom.us/docs/api/events/ "operation/createEventSession")
- [Update session livestream configuration](https://developers.zoom.us/docs/api/events/ "operation/UpdateSessionLivestreamConfiguration")
- [Delete session reservations](https://developers.zoom.us/docs/api/events/ "operation/DeleteSessionReservations")
- [Update a session](https://developers.zoom.us/docs/api/events/ "operation/updateEventSession")
- [Create or update session interpreters](https://developers.zoom.us/docs/api/events/ "operation/updateSessionInterpreters")

### zoom_events_speakers:read

View event speaker information

**Associated APIs:**

- [List speakers](https://developers.zoom.us/docs/api/events/ "operation/getSpeakers")
- [Get a speaker](https://developers.zoom.us/docs/api/events/ "operation/getSpeaker")

### zoom_events_speakers:read:admin

View event speaker information

**Associated APIs:**

- [List speakers](https://developers.zoom.us/docs/api/events/ "operation/getSpeakers")
- [Get a speaker](https://developers.zoom.us/docs/api/events/ "operation/getSpeaker")

### zoom_events_speakers:write

Manage event speaker information

**Associated APIs:**

- [Create a speaker](https://developers.zoom.us/docs/api/events/ "operation/createSpeaker")
- [Update a speaker](https://developers.zoom.us/docs/api/events/ "operation/updateSpeaker")
- [Delete a speaker](https://developers.zoom.us/docs/api/events/ "operation/deleteSpeaker")

### zoom_events_speakers:write:admin

Manage event speaker information

**Associated APIs:**

- [Create a speaker](https://developers.zoom.us/docs/api/events/ "operation/createSpeaker")
- [Delete a speaker](https://developers.zoom.us/docs/api/events/ "operation/deleteSpeaker")
- [Update a speaker](https://developers.zoom.us/docs/api/events/ "operation/updateSpeaker")

### zoom_events_ticket_types:read

View all event ticket types

**Associated APIs:**

- [List ticket types](https://developers.zoom.us/docs/api/events/ "operation/getEventTicketTypes")
- [List registration questions for ticket type](https://developers.zoom.us/docs/api/events/ "operation/getRegistrationQuestionsForTicketType")
- [List registration questions for an event](https://developers.zoom.us/docs/api/events/ "operation/getRegistrationQuestionsForEvent")

### zoom_events_ticket_types:read:admin

View all event ticket types

**Associated APIs:**

- [List ticket types](https://developers.zoom.us/docs/api/events/ "operation/getEventTicketTypes")
- [List registration questions for an event](https://developers.zoom.us/docs/api/events/ "operation/getRegistrationQuestionsForEvent")
- [List registration questions for ticket type](https://developers.zoom.us/docs/api/events/ "operation/getRegistrationQuestionsForTicketType")

### zoom_events_ticket_types:write

View and manage event ticket types

**Associated APIs:**

- [Create an event ticket type](https://developers.zoom.us/docs/api/events/ "operation/createTicketType")
- [Update registration questions for an event](https://developers.zoom.us/docs/api/events/ "operation/updateRegistrationQuestionsForEvent")
- [Update ticket type for an event](https://developers.zoom.us/docs/api/events/ "operation/updateTicketType")
- [Delete a ticket type](https://developers.zoom.us/docs/api/events/ "operation/deleteEventTicketType")
- [Update registration questions for ticket type](https://developers.zoom.us/docs/api/events/ "operation/updateRegistrationQuestionsForTicketType")

### zoom_events_ticket_types:write:admin

View and manage event ticket types

**Associated APIs:**

- [Update ticket type for an event](https://developers.zoom.us/docs/api/events/ "operation/updateTicketType")
- [Update registration questions for an event](https://developers.zoom.us/docs/api/events/ "operation/updateRegistrationQuestionsForEvent")
- [Create an event ticket type](https://developers.zoom.us/docs/api/events/ "operation/createTicketType")
- [Update registration questions for ticket type](https://developers.zoom.us/docs/api/events/ "operation/updateRegistrationQuestionsForTicketType")
- [Delete a ticket type](https://developers.zoom.us/docs/api/events/ "operation/deleteEventTicketType")

### zoom_events_tickets:read

View event tickets and event ticket details

**Associated APIs:**

- [Get a ticket](https://developers.zoom.us/docs/api/events/ "operation/getTicketDetails")
- [List tickets](https://developers.zoom.us/docs/api/events/ "operation/getTickets")

### zoom_events_tickets:read:admin

View event tickets information

**Associated APIs:**

- [Get a ticket](https://developers.zoom.us/docs/api/events/ "operation/getTicketDetails")
- [List tickets](https://developers.zoom.us/docs/api/events/ "operation/getTickets")

### zoom_events_tickets:write

Create event tickets

**Associated APIs:**

- [Create tickets](https://developers.zoom.us/docs/api/events/ "operation/createTickets")
- [Delete a ticket](https://developers.zoom.us/docs/api/events/ "operation/deleteTicket")
- [Update ticket](https://developers.zoom.us/docs/api/events/ "operation/Updateticket")

### zoom_events_tickets:write:admin

View and manage event tickets information

**Associated APIs:**

- [Delete a ticket](https://developers.zoom.us/docs/api/events/ "operation/deleteTicket")
- [Create tickets](https://developers.zoom.us/docs/api/events/ "operation/createTickets")
- [Update ticket](https://developers.zoom.us/docs/api/events/ "operation/Updateticket")

### zoom_events_vod_channels:read

View on-demand video channels

**Associated APIs:**

- [Get VOD channel details](https://developers.zoom.us/docs/api/events/ "operation/getVODChannelDetail")
- [List VOD channel videos](https://developers.zoom.us/docs/api/events/ "operation/ListVODChannelVideos")
- [List channels](https://developers.zoom.us/docs/api/events/ "operation/getVODChannels")

### zoom_events_vod_channels:read:admin

View on-demand video channels

**Associated APIs:**

- [List channels](https://developers.zoom.us/docs/api/events/ "operation/getVODChannels")
- [List VOD channel videos](https://developers.zoom.us/docs/api/events/ "operation/ListVODChannelVideos")
- [Get VOD channel details](https://developers.zoom.us/docs/api/events/ "operation/getVODChannelDetail")

### zoom_events_vod_channels:write

View and manage on-demand video channels

**Associated APIs:**

- [Add VOD channel videos](https://developers.zoom.us/docs/api/events/ "operation/AddVODChannelVideos")
- [Create VOD channel](https://developers.zoom.us/docs/api/events/ "operation/createVodChannel")
- [Delete VOD channel video](https://developers.zoom.us/docs/api/events/ "operation/DeleteVODChannelVideo")
- [VOD channel actions](https://developers.zoom.us/docs/api/events/ "operation/vodChannelActions")
- [Update VOD channel](https://developers.zoom.us/docs/api/events/ "operation/UpdateVideoChannel")
- [Delete VOD Channel](https://developers.zoom.us/docs/api/events/ "operation/DeleteVODChannel")

### zoom_events_vod_channels:write:admin

View and manage on-demand video channels

**Associated APIs:**

- [Update VOD channel](https://developers.zoom.us/docs/api/events/ "operation/UpdateVideoChannel")
- [Add VOD channel videos](https://developers.zoom.us/docs/api/events/ "operation/AddVODChannelVideos")
- [Create VOD channel](https://developers.zoom.us/docs/api/events/ "operation/createVodChannel")
- [Delete VOD channel video](https://developers.zoom.us/docs/api/events/ "operation/DeleteVODChannelVideo")
- [VOD channel actions](https://developers.zoom.us/docs/api/events/ "operation/vodChannelActions")
- [Delete VOD Channel](https://developers.zoom.us/docs/api/events/ "operation/DeleteVODChannel")

### zoom_events_vod_registration:read

Read VOD channel registrations

**Associated APIs:**

- [List VOD Registration](https://developers.zoom.us/docs/api/events/ "operation/ListVODRegistration")
- [Get VOD Registration Questions](https://developers.zoom.us/docs/api/events/ "operation/getRegistrationQuestionsForVODChannel")

### zoom_events_vod_registration:read:admin

Read VOD channel registration settings

**Associated APIs:**

- [List VOD Registration](https://developers.zoom.us/docs/api/events/ "operation/ListVODRegistration")
- [Get VOD Registration Questions](https://developers.zoom.us/docs/api/events/ "operation/getRegistrationQuestionsForVODChannel")

### zoom_events_vod_registration:write

Update VOD channel registrations

**Associated APIs:**

- [update VOD channel registration questions](https://developers.zoom.us/docs/api/events/ "operation/updateRegistrationQuestionsForVODchannel")
- [VOD channel registration](https://developers.zoom.us/docs/api/events/ "operation/VODTicketRegistration")

### zoom_events_vod_registration:write:admin

Update VOD channel registrations

**Associated APIs:**

- [update VOD channel registration questions](https://developers.zoom.us/docs/api/events/ "operation/updateRegistrationQuestionsForVODchannel")
- [VOD channel registration](https://developers.zoom.us/docs/api/events/ "operation/VODTicketRegistration")

### zoom_events_vod_reports:read

Zoom Events VOD reports

**Associated APIs:**

- [Get VOD channel registration report](https://developers.zoom.us/docs/api/events/ "operation/VodChannelReigistration")

### zoom_events_vod_reports:read:admin

Zoom events VOD reports

**Associated APIs:**

- [Get VOD channel registration report](https://developers.zoom.us/docs/api/events/ "operation/VodChannelReigistration")

## Zoom IQ

### iq_account:read:admin

View all account settings information

**Associated APIs:**

- [Get indicators settings [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/accountSettingsIndicatorsDeprecated")
- [Get indicators settings](https://developers.zoom.us/docs/api/iq/ "operation/accountIndicatorsSettings")

### iq_coaching:read

View your coaching information

**Associated APIs:**

- [Get conversation scorecards](https://developers.zoom.us/docs/api/iq/ "operation/getConversationScorecardsById")
- [Get conversation scorecards [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationScorecardsDeprecated")

### iq_coaching:read:admin

View all coaching information

**Associated APIs:**

- [Get conversation scorecards](https://developers.zoom.us/docs/api/iq/ "operation/getConversationScorecardsById")
- [Get conversation scorecards [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationScorecardsDeprecated")

### iq_comment:read

View your comments information

**Associated APIs:**

- [Get conversation comments](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsById")
- [Get conversation comments [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsDeprecated")

### iq_comment:read:admin

Manage all comments information

**Associated APIs:**

- [Get conversation comments](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsById")
- [Get conversation comments [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsDeprecated")

### iq_comment:write

Mangage your comments information

**Associated APIs:**

- [Get conversation comments [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsDeprecated")
- [Get conversation comments](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsById")
- [Add new comments to the conversation](https://developers.zoom.us/docs/api/iq/ "operation/addConversationComments")
- [Add new comments to the conversation [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/addConversationCommentDeprecated")
- [Delete conversation's comment](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationCommentById")
- [Edit conversation comment](https://developers.zoom.us/docs/api/iq/ "operation/editConversationCommentById")
- [Delete conversation's comment [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationCommentDeprecated")
- [Edit conversation comment [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/editConversationCommentDeprecated")

### iq_comment:write:admin

Manage all comments information

**Associated APIs:**

- [Add new comments to the conversation [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/addConversationCommentDeprecated")
- [Edit conversation comment](https://developers.zoom.us/docs/api/iq/ "operation/editConversationCommentById")
- [Delete conversation's comment [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationCommentDeprecated")
- [Delete conversation's comment](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationCommentById")
- [Edit conversation comment [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/editConversationCommentDeprecated")
- [Add new comments to the conversation](https://developers.zoom.us/docs/api/iq/ "operation/addConversationComments")
- [Get conversation comments [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsDeprecated")
- [Get conversation comments](https://developers.zoom.us/docs/api/iq/ "operation/getConversationCommentsById")

### iq_conversation:read

View your conversations information

**Associated APIs:**

- [Get conversation content analysis](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisById")
- [Get conversation content analysis [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisDeprecated")
- [Get conversation interactions [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteractionsDeprecated")
- [List conversations](https://developers.zoom.us/docs/api/iq/ "operation/listAllConversations")
- [Get conversation information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInfoDeprecated")
- [Get conversation interactions](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteraction")
- [List scheduled meetings](https://developers.zoom.us/docs/api/iq/ "operation/Listallscheduledmeetings")
- [Get conversation information](https://developers.zoom.us/docs/api/iq/ "operation/getConversationDetail")
- [List conversations [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listConversationsDeprecated")

### iq_conversation:read:admin

View all conversations information

**Associated APIs:**

- [Get conversation content analysis](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisById")
- [List conversations](https://developers.zoom.us/docs/api/iq/ "operation/listAllConversations")
- [Get conversation interactions [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteractionsDeprecated")
- [Get conversation content analysis [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisDeprecated")
- [Get conversation information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInfoDeprecated")
- [List conversations [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listConversationsDeprecated")
- [Get conversation interactions](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteraction")
- [List scheduled meetings](https://developers.zoom.us/docs/api/iq/ "operation/Listallscheduledmeetings")
- [Get conversation information](https://developers.zoom.us/docs/api/iq/ "operation/getConversationDetail")

### iq_conversation:write

Manage your conversations information

**Associated APIs:**

- [Update conversation host id to new host id by conversation id [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/UpdateconversationhostidtonewhostidbyconversationidDeprecated")
- [Get conversation information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInfoDeprecated")
- [Get conversation interactions [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteractionsDeprecated")
- [Delete conversation by conversation ID [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationDeprecated")
- [Add conversation by file id or download url.](https://developers.zoom.us/docs/api/iq/ "operation/AddConversationByFileIdOrDownloadUrl")
- [Add conversation by meeting record url or meeting UUID.](https://developers.zoom.us/docs/api/iq/ "operation/addConversationByRecord")
- [Upload IQ file [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/UploadIQFileDeprecated")
- [Get conversation interactions](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteraction")
- [List scheduled meetings](https://developers.zoom.us/docs/api/iq/ "operation/Listallscheduledmeetings")
- [Initiate and complete a multipart upload.](https://developers.zoom.us/docs/api/iq/ "operation/InitiateAndCompleteAMultipartUpload")
- [Get conversation information](https://developers.zoom.us/docs/api/iq/ "operation/getConversationDetail")
- [Add conversation by file id or download url. [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/AddConversationByFileIdOrDownloadUrlDeprecated")
- [Add conversation by meeting record url or meeting UUID. [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/addConversationDeprecated")
- [Upload iq multipart file.](https://developers.zoom.us/docs/api/iq/ "operation/UploadZraMultipartFile.")
- [Get conversation content analysis [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisDeprecated")
- [Upload IQ file](https://developers.zoom.us/docs/api/iq/ "operation/UploadZraFile")
- [Update conversation host id to new host id by conversation id](https://developers.zoom.us/docs/api/iq/ "operation/UpdateConversationhostid2NewHostidByConversationId")
- [Delete conversation by conversation ID](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationById")
- [Get conversation content analysis](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisById")
- [List conversations](https://developers.zoom.us/docs/api/iq/ "operation/listAllConversations")
- [List conversations [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listConversationsDeprecated")
- [Upload iq multipart file. [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/UploadIqMultipartFileDeprecated")

### iq_conversation:write:admin

Manage all conversations information

**Associated APIs:**

- [Get conversation interactions](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteraction")
- [List conversations [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listConversationsDeprecated")
- [Upload iq multipart file. [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/UploadIqMultipartFileDeprecated")
- [Delete conversation by conversation ID [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationDeprecated")
- [Update conversation host id to new host id by conversation id [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/UpdateconversationhostidtonewhostidbyconversationidDeprecated")
- [List conversations](https://developers.zoom.us/docs/api/iq/ "operation/listAllConversations")
- [Upload IQ file [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/UploadIQFileDeprecated")
- [Get conversation interactions [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInteractionsDeprecated")
- [Upload iq multipart file.](https://developers.zoom.us/docs/api/iq/ "operation/UploadZraMultipartFile.")
- [Add conversation by meeting record url or meeting UUID. [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/addConversationDeprecated")
- [List scheduled meetings](https://developers.zoom.us/docs/api/iq/ "operation/Listallscheduledmeetings")
- [Get conversation information](https://developers.zoom.us/docs/api/iq/ "operation/getConversationDetail")
- [Add conversation by meeting record url or meeting UUID.](https://developers.zoom.us/docs/api/iq/ "operation/addConversationByRecord")
- [Update conversation host id to new host id by conversation id](https://developers.zoom.us/docs/api/iq/ "operation/UpdateConversationhostid2NewHostidByConversationId")
- [Get conversation content analysis](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisById")
- [Add conversation by file id or download url. [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/AddConversationByFileIdOrDownloadUrlDeprecated")
- [Get conversation content analysis [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationContentAnalysisDeprecated")
- [Upload IQ file](https://developers.zoom.us/docs/api/iq/ "operation/UploadZraFile")
- [Initiate and complete a multipart upload.](https://developers.zoom.us/docs/api/iq/ "operation/InitiateAndCompleteAMultipartUpload")
- [Get conversation information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getConversationInfoDeprecated")
- [Add conversation by file id or download url.](https://developers.zoom.us/docs/api/iq/ "operation/AddConversationByFileIdOrDownloadUrl")
- [Delete conversation by conversation ID](https://developers.zoom.us/docs/api/iq/ "operation/deleteConversationById")

### iq_deal:read

Retrieve ZoomIQ Deal information with activity

**Associated APIs:**

- [List deals [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listDealsDeprecated")
- [Get deal information](https://developers.zoom.us/docs/api/iq/ "operation/getDealDetail")
- [List deals](https://developers.zoom.us/docs/api/iq/ "operation/listAllDeals")
- [Get deal activities](https://developers.zoom.us/docs/api/iq/ "operation/geAllActivitiesFromDeal")
- [Get deal information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealInfoDeprecated")
- [Get deal activities [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealActivitiesDeprecated")

### iq_deal:read:admin

Retrieve ZoomIQ Deal information with activity

**Associated APIs:**

- [Get deal information](https://developers.zoom.us/docs/api/iq/ "operation/getDealDetail")
- [List deals [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listDealsDeprecated")
- [Get deal information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealInfoDeprecated")
- [Get deal activities [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealActivitiesDeprecated")
- [Get deal activities](https://developers.zoom.us/docs/api/iq/ "operation/geAllActivitiesFromDeal")
- [List deals](https://developers.zoom.us/docs/api/iq/ "operation/listAllDeals")

### iq_deal:write

View and manage deal activities

**Associated APIs:**

- [List deals [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listDealsDeprecated")
- [Get deal information](https://developers.zoom.us/docs/api/iq/ "operation/getDealDetail")
- [Get deal activities [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealActivitiesDeprecated")
- [Delete activity from the deal](https://developers.zoom.us/docs/api/iq/ "operation/DeleteActivityFromDeal")
- [Get deal information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealInfoDeprecated")
- [Get deal activities](https://developers.zoom.us/docs/api/iq/ "operation/geAllActivitiesFromDeal")
- [Delete activity from the deal [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/DeleteActivityFromTheDealDeprecated")
- [List deals](https://developers.zoom.us/docs/api/iq/ "operation/listAllDeals")

### iq_deal:write:admin

View and manage deal activities

**Associated APIs:**

- [Delete activity from the deal [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/DeleteActivityFromTheDealDeprecated")
- [Get deal activities [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealActivitiesDeprecated")
- [Delete activity from the deal](https://developers.zoom.us/docs/api/iq/ "operation/DeleteActivityFromDeal")
- [List deals [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/listDealsDeprecated")
- [Get deal information [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getDealInfoDeprecated")
- [Get deal information](https://developers.zoom.us/docs/api/iq/ "operation/getDealDetail")
- [List deals](https://developers.zoom.us/docs/api/iq/ "operation/listAllDeals")
- [Get deal activities](https://developers.zoom.us/docs/api/iq/ "operation/geAllActivitiesFromDeal")

### iq_playlist:read

View all playlists information

**Associated APIs:**

- [Get a user's playlist [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getUserPlaylistDeprecated")
- [Get a user's playlist](https://developers.zoom.us/docs/api/iq/ "operation/getUserPlaylists")

### iq_playlist:read:admin

View all playlists information

**Associated APIs:**

- [Get a user's playlist [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/getUserPlaylistDeprecated")
- [Get a user's playlist](https://developers.zoom.us/docs/api/iq/ "operation/getUserPlaylists")

### iq_team:read

Get team info in User level

**Associated APIs:**

- [List Account Teams](https://developers.zoom.us/docs/api/iq/ "operation/ListTeams")
- [List Account Teams [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/ListAccountTeamsDeprecated")

### iq_team:read:admin

Get team info

**Associated APIs:**

- [List Account Teams [Deprecated]](https://developers.zoom.us/docs/api/iq/ "operation/ListAccountTeamsDeprecated")
- [List Unassigned Team Users](https://developers.zoom.us/docs/api/iq/ "operation/ListUnassignedTeamUsers")
- [Get Team Detail](https://developers.zoom.us/docs/api/iq/ "operation/GetTeamDetail")
- [List Team Managers](https://developers.zoom.us/docs/api/iq/ "operation/ListTeamManagers")
- [List Account Teams](https://developers.zoom.us/docs/api/iq/ "operation/ListTeams")
- [List Team Members](https://developers.zoom.us/docs/api/iq/ "operation/ListTeamMembers")

### iq_team:write:admin

team resource read&edit

**Associated APIs:**

- [Remove additional access from current team](https://developers.zoom.us/docs/api/iq/ "operation/DeleteSharedFromTeams")
- [Assign Team Members](https://developers.zoom.us/docs/api/iq/ "operation/AssignTeamMembers")
- [Move team to new parent](https://developers.zoom.us/docs/api/iq/ "operation/MoveTeam")
- [Assign Team Managers](https://developers.zoom.us/docs/api/iq/ "operation/AssignTeamManagers")
- [Unassign Team Managers](https://developers.zoom.us/docs/api/iq/ "operation/UnassignTeamManagers")
- [Create Team](https://developers.zoom.us/docs/api/iq/ "operation/CreateTeam")
- [Delete Team](https://developers.zoom.us/docs/api/iq/ "operation/DeleteTeam")
- [Update Team name](https://developers.zoom.us/docs/api/iq/ "operation/UpdateTeam")
- [Remove additional access from target teams](https://developers.zoom.us/docs/api/iq/ "operation/DeleteSharedToTeams")
- [Grant additional access to current team](https://developers.zoom.us/docs/api/iq/ "operation/AddSharedFromTeams")
- [Unassign Team Members](https://developers.zoom.us/docs/api/iq/ "operation/UnassignTeamMembers")
- [Grant additional access to target teams](https://developers.zoom.us/docs/api/iq/ "operation/AddSharedToTeams")

## Zoom Meeting

### meeting_summary:write

View and manage your meeting summaries

**Associated APIs:**

- [Delete a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ "operation/Deletemeetingorwebinarsummary")

### meeting_summary:write:admin

View and manage all user meeting summaries

**Associated APIs:**

- [Delete a meeting or webinar summary](https://developers.zoom.us/docs/api/meetings/ "operation/Deletemeetingorwebinarsummary")

## Zoom Quality Management

### qm_interactions:write

Manage the interactions.

### qm_interactions:write:admin

Manage the interactions.

## Zoom User

### division:read:admin

View divisions

**Associated APIs:**

- [List divisions](https://developers.zoom.us/docs/api/users/ "operation/listDivisions")
- [Get a division](https://developers.zoom.us/docs/api/users/ "operation/Getdivision")
- [List division members](https://developers.zoom.us/docs/api/users/ "operation/listDivisionMembers")

### division:wirte:admin

View and manage divisions

**Associated APIs:**

- [Create a division](https://developers.zoom.us/docs/api/users/ "operation/Createadivision")
- [Update a division](https://developers.zoom.us/docs/api/users/ "operation/Updateadivision")
- [Get a division](https://developers.zoom.us/docs/api/users/ "operation/Getdivision")
- [Assign a division](https://developers.zoom.us/docs/api/users/ "operation/assigndivisionMember")
- [Delete a division](https://developers.zoom.us/docs/api/users/ "operation/Deletedivision")

## Zoom Video Management

### video_mgmt_channels:read

View video channels information

**Associated APIs:**

- [List channels](https://developers.zoom.us/docs/api/video-management/ "operation/listVideoChannels")
- [List channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/listChannelPermissions")
- [List channel videos](https://developers.zoom.us/docs/api/video-management/ "operation/ListChannelVideos")
- [List channel playlists](https://developers.zoom.us/docs/api/video-management/ "operation/ListChannelPlaylists")
- [Get channel details](https://developers.zoom.us/docs/api/video-management/ "operation/getChannelDetail")

### video_mgmt_channels:read:admin

View video channels information

**Associated APIs:**

- [List channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/listChannelPermissions")
- [Get channel details](https://developers.zoom.us/docs/api/video-management/ "operation/getChannelDetail")
- [List channel playlists](https://developers.zoom.us/docs/api/video-management/ "operation/ListChannelPlaylists")
- [List channel videos](https://developers.zoom.us/docs/api/video-management/ "operation/ListChannelVideos")
- [List channels](https://developers.zoom.us/docs/api/video-management/ "operation/listVideoChannels")

### video_mgmt_channels:write

Manage video channels

**Associated APIs:**

- [Add channel playlists](https://developers.zoom.us/docs/api/video-management/ "operation/AddChannelPlaylists")
- [Delete channel](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannel")
- [Channel actions](https://developers.zoom.us/docs/api/video-management/ "operation/channelActions")
- [Update channel](https://developers.zoom.us/docs/api/video-management/ "operation/UpdateVideoChannel")
- [Create a channel](https://developers.zoom.us/docs/api/video-management/ "operation/createChannel")
- [Delete channel videos](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannelVideos")
- [Create channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/createChannelPermissions")
- [Delete channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannelPermissions")
- [Add channel videos](https://developers.zoom.us/docs/api/video-management/ "operation/AddChannelVideos")
- [Delete channel playlists](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannelPlaylists")
- [Update channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/updateChannelPermissions")

### video_mgmt_channels:write:admin

Manage video channels

**Associated APIs:**

- [Add channel playlists](https://developers.zoom.us/docs/api/video-management/ "operation/AddChannelPlaylists")
- [Channel actions](https://developers.zoom.us/docs/api/video-management/ "operation/channelActions")
- [Update channel](https://developers.zoom.us/docs/api/video-management/ "operation/UpdateVideoChannel")
- [Delete channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannelPermissions")
- [Add channel videos](https://developers.zoom.us/docs/api/video-management/ "operation/AddChannelVideos")
- [Delete channel videos](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannelVideos")
- [Update channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/updateChannelPermissions")
- [Create a channel](https://developers.zoom.us/docs/api/video-management/ "operation/createChannel")
- [Create channel permissions](https://developers.zoom.us/docs/api/video-management/ "operation/createChannelPermissions")
- [Delete channel playlists](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannelPlaylists")
- [Delete channel](https://developers.zoom.us/docs/api/video-management/ "operation/DeleteChannel")

### video_mgmt_file:write

Upload file to video management

**Associated APIs:**

- [Upload file for video management](https://developers.zoom.us/docs/api/video-management/ "operation/uploadVODtFile")

### video_mgmt_file:write:admin

upload a file to video management

**Associated APIs:**

- [Upload file for video management](https://developers.zoom.us/docs/api/video-management/ "operation/uploadVODtFile")

### video_mgmt_playlists:read

View playlists

**Associated APIs:**

- [List playlist videos](https://developers.zoom.us/docs/api/video-management/ "operation/ListPlaylistVideos")
- [List playlists](https://developers.zoom.us/docs/api/video-management/ "operation/ListPlaylists")

### video_mgmt_playlists:read:admin

View playlists

**Associated APIs:**

- [List playlists](https://developers.zoom.us/docs/api/video-management/ "operation/ListPlaylists")
- [List playlist videos](https://developers.zoom.us/docs/api/video-management/ "operation/ListPlaylistVideos")

### video_mgmt_playlists:write

Manage playlists

**Associated APIs:**

- [Delete playlist videos](https://developers.zoom.us/docs/api/video-management/ "operation/DeletePlaylistVideos")
- [Delete playlist](https://developers.zoom.us/docs/api/video-management/ "operation/DeletePlaylist")
- [Create a playlist](https://developers.zoom.us/docs/api/video-management/ "operation/createPlaylist")
- [Update playlist](https://developers.zoom.us/docs/api/video-management/ "operation/UpdatePlaylist")
- [Add playlist videos](https://developers.zoom.us/docs/api/video-management/ "operation/AddPlaylistVideos")

### video_mgmt_playlists:write:admin

Manage playlists

**Associated APIs:**

- [Create a playlist](https://developers.zoom.us/docs/api/video-management/ "operation/createPlaylist")
- [Delete playlist](https://developers.zoom.us/docs/api/video-management/ "operation/DeletePlaylist")
- [Update playlist](https://developers.zoom.us/docs/api/video-management/ "operation/UpdatePlaylist")
- [Delete playlist videos](https://developers.zoom.us/docs/api/video-management/ "operation/DeletePlaylistVideos")
- [Add playlist videos](https://developers.zoom.us/docs/api/video-management/ "operation/AddPlaylistVideos")

### video_mgmt_videos:read

View videos information

**Associated APIs:**

- [List all videos](https://developers.zoom.us/docs/api/video-management/ "operation/ListAllVideos")

### video_mgmt_videos:read:admin

View videos information

**Associated APIs:**

- [List all videos](https://developers.zoom.us/docs/api/video-management/ "operation/ListAllVideos")

## ZoomCommerce

### zoom_commerce:read:admin

Zoom commerce API read access for account admin

**Associated APIs:**

- [Gets all quotes for a Zoom partner](https://developers.zoom.us/docs/api/commerce/ "operation/getAllQuotes")
- [Gets all valid Deal Registrations for a partner](https://developers.zoom.us/docs/api/commerce/ "operation/getAllDealRegs")
- [Get the list of all accounts associated with a Zoom Partner/Sub-Reseller, by the account type](https://developers.zoom.us/docs/api/commerce/ "operation/getAllAccounts")
- [Gets details of all files associated with a quote or deal registration](https://developers.zoom.us/docs/api/commerce/ "operation/allFileDetails")
- [Get detailed information about a specific invoice for a distributor or a reseller](https://developers.zoom.us/docs/api/commerce/ "operation/getInvoiceDetail")
- [Gets the PDF document for the billing document ID](https://developers.zoom.us/docs/api/commerce/ "operation/downloadBillingDoc")
- [Gets details of a deal registration by the deal registration](https://developers.zoom.us/docs/api/commerce/ "operation/getDealRegDetails")
- [Retrieves all valid Zoom Campaigns which a deal registration can be associated with.](https://developers.zoom.us/docs/api/commerce/ "operation/getCampaigns")
- [Gets the details for a Zoom product or offer.](https://developers.zoom.us/docs/api/commerce/ "operation/getOfferDetail")
- [Gets all orders for a Zoom partner.](https://developers.zoom.us/docs/api/commerce/ "operation/getAllOrders")
- [Download a file associated with a quote or deal registration.](https://developers.zoom.us/docs/api/commerce/ "operation/downloadFile.")
- [Gets Zoom Product Catalog for a Zoom Partner](https://developers.zoom.us/docs/api/commerce/ "operation/getOffers")
- [Get trial details for an end customer by their Zoom account number or the trial ID](https://developers.zoom.us/docs/api/commerce/ "operation/getTrialDetails")
- [Gets subscription details for a given subscription number](https://developers.zoom.us/docs/api/commerce/ "operation/getSubscriptionDetails")
- [Gets all billing documents for a distributor or a reseller](https://developers.zoom.us/docs/api/commerce/ "operation/getAllBillingDocs")
- [Get order details by order reference ID](https://developers.zoom.us/docs/api/commerce/ "operation/getOrderDetails")
- [Get quote details by quote reference ID](https://developers.zoom.us/docs/api/commerce/ "operation/getQuoteDetails")
- [Gets subscription changes/versions for a given subscription number.](https://developers.zoom.us/docs/api/commerce/ "operation/getSubscriptionVersions")
- [Get trial subscriptions for a Zoom partner](https://developers.zoom.us/docs/api/commerce/ "operation/getAllTrialSubscriptions")
- [Get the account details for a Zoom Partner/Subreseller/End Customer](https://developers.zoom.us/docs/api/commerce/ "operation/getAccountDetails")
- [Gets the pricebook in a downloadable file](https://developers.zoom.us/docs/api/commerce/ "operation/downloadPricebook")
- [Gets paid subscriptions for a Zoom partner.](https://developers.zoom.us/docs/api/commerce/ "operation/getAllSubscriptions")

### zoom_commerce:write:admin

Zoom Commerce API write access for account admin

**Associated APIs:**

- [Create an end customer account](https://developers.zoom.us/docs/api/commerce/ "operation/createAccount")
- [Update a subscription quote for a Zoom partner](https://developers.zoom.us/docs/api/commerce/ "operation/updateQuote")
- [Preview delta order metrics and subscriptions in an order](https://developers.zoom.us/docs/api/commerce/ "operation/createOrderPreview")
- [Upload an attachment pdf file in context of a deal registration or quote](https://developers.zoom.us/docs/api/commerce/ "operation/uploadFile")
- [Updates an existing deal registration](https://developers.zoom.us/docs/api/commerce/ "operation/Updatesanexistingdealregistration")
- [Create a subscription order for a Zoom partner](https://developers.zoom.us/docs/api/commerce/ "operation/createOrder")
- [Preview delta quote metrics and subscriptions in a quote](https://developers.zoom.us/docs/api/commerce/ "operation/createQuotePreview")
- [Add contacts to an existing end customer or your own account.](https://developers.zoom.us/docs/api/commerce/ "operation/addAccountContact")
- [Creates a new deal registration for a partner](https://developers.zoom.us/docs/api/commerce/ "operation/createDealReg")
- [Create a subscription quote for a Zoom Partner](https://developers.zoom.us/docs/api/commerce/ "operation/createQuote")
- [Submits a subscription quote for provisioning](https://developers.zoom.us/docs/api/commerce/ "operation/provisionQuote")

## ZoomVirtualAgent

### zva:read:km_kbs

View your knowledge bases and articles

**Associated APIs:**

- [Get article](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetArticle")
- [Get articles](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetArticles")
- [Get sync](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetSync")

### zva:write:km_kbs

View and manage your knowledge bases and articles

**Associated APIs:**

- [Create sync request](https://developers.zoom.us/docs/api/virtual-agent/ "operation/CreateSyncRequest")
- [Create article](https://developers.zoom.us/docs/api/virtual-agent/ "operation/CreateArticle")
- [Delete article](https://developers.zoom.us/docs/api/virtual-agent/ "operation/DeleteArticle")
- [Update article](https://developers.zoom.us/docs/api/virtual-agent/ "operation/UpdateArticle")

### zva_report:read

View zva engagements

**Associated APIs:**

- [Get ZVA query details](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVAQueryDetails")
- [Get ZVA transcripts](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVATranscripts")
- [Get ZVA variable details](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVAengagementvariabledetails")
- [Get ZVA engagements](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVAEngagements")
- [Get ZVA Surveys](https://developers.zoom.us/docs/api/virtual-agent/ "operation/GetZVASurveys")

## workforce_management

### workforce_management:read:admin

View workforce management information

**Associated APIs:**

- [Next Migrate scopes](https://developers.zoom.us/docs/integrations/migrate/)
- [GitHub](https://github.com/zoom)
- [Youtube](https://www.youtube.com/@ZoomDevelopers)
- [Developer Forum](https://devforum.zoom.us/)
- [Help](https://developers.zoom.us/support/)
- [Terms](https://zoom.us/terms)
- [Privacy Policy](https://zoom.us/privacy)
- [API Terms of Use](https://explore.zoom.us/docs/en-us/zoom_api_license_and_tou.html)
- [Marketplace Developer Agreement](https://explore.zoom.us/en/marketplace-developer-agreement/)

