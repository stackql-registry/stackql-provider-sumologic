--- 
title: granular_usage_config
hide_title: false
hide_table_of_contents: false
keywords:
  - granular_usage_config
  - account
  - sumologic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the granular_usage_config resource in the sumologic account service using SQL"
custom_edit_url: null
image: /img/stackql-sumologic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>granular_usage_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="granular_usage_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="sumologic.account.granular_usage_config" /></td></tr>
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

Current GUV configuration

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
    <td><CopyableCode code="dashboard_id" /></td>
    <td><code>string</code></td>
    <td>ID of the provisioned dashboard (wire: dashboardId)</td>
</tr>
<tr>
    <td><CopyableCode code="lookup_table_id" /></td>
    <td><code>string</code></td>
    <td>ID of the ownership mapping lookup table (wire: lookupTableId)</td>
</tr>
<tr>
    <td><CopyableCode code="breakdown_by" /></td>
    <td><code>string</code></td>
    <td>Breakdown the dashboard opens with: the value from the last provision call if it is still one of breakdownByOptions, otherwise sourceCategory.  (example: sourceCategory) (wire: breakdownBy)</td>
</tr>
<tr>
    <td><CopyableCode code="breakdown_by_options" /></td>
    <td><code>array</code></td>
    <td>All available breakdown options (raw tags + lookup columns) (wire: breakdownByOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="custom_tags" /></td>
    <td><code>array</code></td>
    <td>Customer-configured custom tags (wire: customTags)</td>
</tr>
<tr>
    <td><CopyableCode code="enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether GUV is enabled for this customer</td>
</tr>
<tr>
    <td><CopyableCode code="enabled_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When GUV was first enabled (wire: enabledAt)</td>
</tr>
<tr>
    <td><CopyableCode code="lookup_columns" /></td>
    <td><code>array</code></td>
    <td>Columns discovered from the lookup CSV (wire: lookupColumns)</td>
</tr>
<tr>
    <td><CopyableCode code="lookup_key_field" /></td>
    <td><code>string</code></td>
    <td>Which raw tag the lookup maps from (wire: lookupKeyField)</td>
</tr>
<tr>
    <td><CopyableCode code="standard_tags" /></td>
    <td><code>array</code></td>
    <td>Standard tags (always available) (wire: standardTags)</td>
</tr>
<tr>
    <td><CopyableCode code="tag_filters" /></td>
    <td><code>object</code></td>
    <td>Tag filters applied to the dashboard by the last provision call. Map of tag name to filter value; tags without an entry are unfiltered (*).  (wire: tagFilters)</td>
</tr>
<tr>
    <td><CopyableCode code="template_version" /></td>
    <td><code>integer (int32)</code></td>
    <td>Current dashboard template version (wire: templateVersion)</td>
</tr>
<tr>
    <td><CopyableCode code="tier_filter" /></td>
    <td><code>string</code></td>
    <td>Tier filter applied to the dashboard by the last provision call (* for all) (default: *) (wire: tierFilter)</td>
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
    <td><a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Returns the current GUV configuration for the customer including configured tags, dashboard ID, lookup mapping info, and breakdown options.&lt;br /&gt;</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Update the custom tags for GUV attribution. Writes to DynamoDB config store and propagates to forge via dynamic properties. Re-provisions the dashboard.&lt;br /&gt;</td>
</tr>
<tr>
    <td><a href="#provision_dashboard"><CopyableCode code="provision_dashboard" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Rebuilds the dashboard with the specified filter values baked into queries. Called by the frontend on every filter change.&lt;br /&gt;</td>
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
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Sumo Logic deployment (au, ca, ch, de, eu, fed, in, jp, kr, us1, us2). Resolved from the SUMOLOGIC_ENVIRONMENT environment variable when it is set (x-stackQL-envVar, the same variable the Terraform provider reads); otherwise defaults to us2. A WHERE region = '...' value always takes precedence. (enum: &#91;au, ca, ch, de, eu, fed, in, jp, kr, us1, us2&#93;, default: us2, x-stackQL-envVar: SUMOLOGIC_ENVIRONMENT)</td>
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

Returns the current GUV configuration for the customer including configured tags, dashboard ID, lookup mapping info, and breakdown options.&lt;br /&gt;

```sql
SELECT
dashboard_id,
lookup_table_id,
breakdown_by,
breakdown_by_options,
custom_tags,
enabled,
enabled_at,
lookup_columns,
lookup_key_field,
standard_tags,
tag_filters,
template_version,
tier_filter
FROM sumologic.account.granular_usage_config
WHERE region = '{{ region }}' -- optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Update the custom tags for GUV attribution. Writes to DynamoDB config store and propagates to forge via dynamic properties. Re-provisions the dashboard.&lt;br /&gt;

```sql
UPDATE sumologic.account.granular_usage_config
SET 
enabled = {{ enabled }},
custom_tags = '{{ custom_tags }}'
WHERE 
region = '{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
RETURNING
dashboard_id,
lookup_table_id,
breakdown_by,
breakdown_by_options,
custom_tags,
enabled,
enabled_at,
lookup_columns,
lookup_key_field,
standard_tags,
tag_filters,
template_version,
tier_filter;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="provision_dashboard"
    values={[
        { label: 'provision_dashboard', value: 'provision_dashboard' }
    ]}
>
<TabItem value="provision_dashboard">

Rebuilds the dashboard with the specified filter values baked into queries. Called by the frontend on every filter change.&lt;br /&gt;

```sql
EXEC sumologic.account.granular_usage_config.provision_dashboard 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT) 
@@json=
'{
"tagFilters": "{{ tagFilters }}", 
"tierFilter": "{{ tierFilter }}", 
"breakdownBy": "{{ breakdownBy }}"
}'
;
```
</TabItem>
</Tabs>
