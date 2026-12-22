--- 
title: permissions
hide_title: false
hide_table_of_contents: false
keywords:
  - permissions
  - content
  - sumologic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the permissions resource in the sumologic content service using SQL"
custom_edit_url: null
image: /img/stackql-sumologic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>permissions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="permissions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="sumologic.content.permissions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

A list of permissions for the requested content item.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="explicit_permissions" /></td>
    <td><code>array</code></td>
    <td>Explicitly assigned content permissions. (wire: explicitPermissions)</td>
</tr>
<tr>
    <td><CopyableCode code="implicit_permissions" /></td>
    <td><code>array</code></td>
    <td>Implicitly inherited content permissions. (wire: implicitPermissions)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-id"><code>id</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td><a href="#parameter-explicit_only"><code>explicit_only</code></a>, <a href="#parameter-is_admin_mode"><code>is_admin_mode</code></a></td>
    <td>Returns content permissions of a content item with the given identifier.</td>
</tr>
<tr>
    <td><a href="#add"><CopyableCode code="add" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-id"><code>id</code></a>, <a href="#parameter-region"><code>region</code></a>, <a href="#parameter-contentPermissionAssignments"><code>contentPermissionAssignments</code></a>, <a href="#parameter-notificationMessage"><code>notificationMessage</code></a>, <a href="#parameter-notifyRecipients"><code>notifyRecipients</code></a></td>
    <td><a href="#parameter-isAdminMode"><code>isAdminMode</code></a></td>
    <td>Add permissions to a content item with the given identifier.</td>
</tr>
<tr>
    <td><a href="#remove"><CopyableCode code="remove" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-id"><code>id</code></a>, <a href="#parameter-region"><code>region</code></a>, <a href="#parameter-contentPermissionAssignments"><code>contentPermissionAssignments</code></a>, <a href="#parameter-notificationMessage"><code>notificationMessage</code></a>, <a href="#parameter-notifyRecipients"><code>notifyRecipients</code></a></td>
    <td><a href="#parameter-isAdminMode"><code>isAdminMode</code></a></td>
    <td>Remove permissions from a content item with the given identifier.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-id">
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The identifier of the content item.</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Sumo Logic deployment (au, ca, ch, de, eu, fed, in, jp, kr, us1, us2). Resolved from the SUMOLOGIC_ENVIRONMENT environment variable when it is set (x-stackQL-envVar, the same variable the Terraform provider reads); otherwise defaults to us2. A WHERE region = '...' value always takes precedence. (enum: &#91;au, ca, ch, de, eu, fed, in, jp, kr, us1, us2&#93;, default: us2, x-stackQL-envVar: SUMOLOGIC_ENVIRONMENT)</td>
</tr>
<tr id="parameter-explicit_only">
    <td><CopyableCode code="explicit_only" /></td>
    <td><code>boolean</code></td>
    <td>There are two permission types: explicit and implicit. Permissions specifically assigned to the content item are explicit. Permissions derived from a parent content item, like a folder are implicit. To return only explicit permissions set this to true. (wire: explicitOnly)</td>
</tr>
<tr id="parameter-isAdminMode">
    <td><CopyableCode code="isAdminMode" /></td>
    <td><code>string</code></td>
    <td>Set this to "true" if you want to perform the request as a Content Administrator.</td>
</tr>
<tr id="parameter-is_admin_mode">
    <td><CopyableCode code="is_admin_mode" /></td>
    <td><code>string</code></td>
    <td>Set this to "true" if you want to perform the request as a Content Administrator. (wire: isAdminMode)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

Returns content permissions of a content item with the given identifier.

```sql
SELECT
explicit_permissions,
implicit_permissions
FROM sumologic.content.permissions
WHERE id = '{{ id }}' -- required
AND region = '{{ region }}' -- optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
AND explicit_only = '{{ explicit_only }}'
AND is_admin_mode = '{{ is_admin_mode }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="add"
    values={[
        { label: 'add', value: 'add' },
        { label: 'remove', value: 'remove' }
    ]}
>
<TabItem value="add">

Add permissions to a content item with the given identifier.

```sql
EXEC sumologic.content.permissions.add 
@id='{{ id }}' --required, 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT), 
@isAdminMode='{{ isAdminMode }}' 
@@json=
'{
"contentPermissionAssignments": "{{ contentPermissionAssignments }}", 
"notifyRecipients": {{ notifyRecipients }}, 
"notificationMessage": "{{ notificationMessage }}"
}'
;
```
</TabItem>
<TabItem value="remove">

Remove permissions from a content item with the given identifier.

```sql
EXEC sumologic.content.permissions.remove 
@id='{{ id }}' --required, 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT), 
@isAdminMode='{{ isAdminMode }}' 
@@json=
'{
"contentPermissionAssignments": "{{ contentPermissionAssignments }}", 
"notifyRecipients": {{ notifyRecipients }}, 
"notificationMessage": "{{ notificationMessage }}"
}'
;
```
</TabItem>
</Tabs>
