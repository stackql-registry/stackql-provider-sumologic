--- 
title: pipelines
hide_title: false
hide_table_of_contents: false
keywords:
  - pipelines
  - data_pipelines
  - sumologic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the pipelines resource in the sumologic data_pipelines service using SQL"
custom_edit_url: null
image: /img/stackql-sumologic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>pipelines</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="pipelines" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="sumologic.data_pipelines.pipelines" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

The data pipeline was found and returned.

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Unique identifier of the data pipeline. (example: 00000000HX546)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the data pipeline. (example: default-log-pipeline)</td>
</tr>
<tr>
    <td><CopyableCode code="created_by_user_id" /></td>
    <td><code>string</code></td>
    <td>Identifier of the user who created the pipeline. (example: 00000000HX546) (wire: createdByUserId)</td>
</tr>
<tr>
    <td><CopyableCode code="customer_id" /></td>
    <td><code>string</code></td>
    <td>Identifier of the customer who owns this pipeline. (example: 00000000HX123) (wire: customerId)</td>
</tr>
<tr>
    <td><CopyableCode code="modified_by_user_id" /></td>
    <td><code>string</code></td>
    <td>Identifier of the user who last updated the pipeline. (example: 00000000HX546) (wire: modifiedByUserId)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Creation timestamp in UTC. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the data pipeline. (example: Handles default log ingestion and processing.)</td>
</tr>
<tr>
    <td><CopyableCode code="field_storage_rules_created" /></td>
    <td><code>array</code></td>
    <td>Field Storage Rules created as a side effect of this request. Excludes built-in fields and already-existing rules. (wire: fieldStorageRulesCreated)</td>
</tr>
<tr>
    <td><CopyableCode code="health" /></td>
    <td><code>object</code></td>
    <td>Health status of a data pipeline based on active health incidents. Present on list responses (without events) and detail responses (with events).</td>
</tr>
<tr>
    <td><CopyableCode code="is_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether this pipeline is currently active. (wire: isEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="modified_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last updated timestamp in UTC. (wire: modifiedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="nodes" /></td>
    <td><code>array</code></td>
    <td>List of pipeline nodes with resolved details.</td>
</tr>
<tr>
    <td><CopyableCode code="order" /></td>
    <td><code>integer (int32)</code></td>
    <td>Execution order of this pipeline relative to others of the same type.</td>
</tr>
<tr>
    <td><CopyableCode code="pipeline_type" /></td>
    <td><code>string</code></td>
    <td>Pipeline applicability type. (route_based) (example: route_based) (wire: pipelineType)</td>
</tr>
<tr>
    <td><CopyableCode code="route_expression" /></td>
    <td><code>string</code></td>
    <td>Filter expression. Present only when pipelineType is route_based. (example: _sourceCategory=receiver) (wire: routeExpression)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Pipeline state indicating draft/publish status. 'draft' means never published, 'published' means live with no pending edits, 'published_with_draft' means live with a pending draft edit. (draft, published, published_with_draft) (example: published)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>integer (int64)</code></td>
    <td>Optimistic locking version, incremented on each update.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

A list of all data pipelines.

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Unique identifier of the data pipeline. (example: 00000000HX546)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the data pipeline. (example: default-log-pipeline)</td>
</tr>
<tr>
    <td><CopyableCode code="created_by_user_id" /></td>
    <td><code>string</code></td>
    <td>Identifier of the user who created the pipeline. (example: 00000000HX546) (wire: createdByUserId)</td>
</tr>
<tr>
    <td><CopyableCode code="customer_id" /></td>
    <td><code>string</code></td>
    <td>Identifier of the customer who owns this pipeline. (example: 00000000HX123) (wire: customerId)</td>
</tr>
<tr>
    <td><CopyableCode code="modified_by_user_id" /></td>
    <td><code>string</code></td>
    <td>Identifier of the user who last updated the pipeline. (example: 00000000HX546) (wire: modifiedByUserId)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Creation timestamp in UTC. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the data pipeline. (example: Handles default log ingestion and processing.)</td>
</tr>
<tr>
    <td><CopyableCode code="health" /></td>
    <td><code>object</code></td>
    <td>Health status of a data pipeline based on active health incidents. Present on list responses (without events) and detail responses (with events).</td>
</tr>
<tr>
    <td><CopyableCode code="is_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether this pipeline is currently active. (wire: isEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="modified_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last updated timestamp in UTC. (wire: modifiedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="order" /></td>
    <td><code>integer (int32)</code></td>
    <td>Execution order of this pipeline relative to others of the same type.</td>
</tr>
<tr>
    <td><CopyableCode code="pipeline_type" /></td>
    <td><code>string</code></td>
    <td>Pipeline applicability type. (route_based) (example: route_based) (wire: pipelineType)</td>
</tr>
<tr>
    <td><CopyableCode code="route_expression" /></td>
    <td><code>string</code></td>
    <td>Filter expression. Present only when pipelineType is route_based. (example: _sourceCategory=receiver) (wire: routeExpression)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Pipeline state indicating draft/publish status. 'draft' means never published, 'published' means live with no pending edits, 'published_with_draft' means live with a pending draft edit. (draft, published, published_with_draft) (example: published)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>integer (int64)</code></td>
    <td>Optimistic locking version, incremented on each update.</td>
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
    <td><a href="#parameter-pipeline_id"><code>pipeline_id</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Returns the full details of a data pipeline, including all processor groups and processors.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Returns all data pipelines for the customer, ordered by their execution order.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-nodes"><code>nodes</code></a>, <a href="#parameter-pipeline_type"><code>pipeline_type</code></a></td>
    <td></td>
    <td>Create a new data pipeline with the specified processor groups. The pipeline order is assigned automatically by the system and the new pipeline is appended at the last position in the execution sequence. Use the reorder API to change the pipeline order after creation.</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-pipeline_id"><code>pipeline_id</code></a>, <a href="#parameter-region"><code>region</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-nodes"><code>nodes</code></a>, <a href="#parameter-pipeline_type"><code>pipeline_type</code></a>, <a href="#parameter-version"><code>version</code></a></td>
    <td></td>
    <td>Updates an existing data pipeline. The full pipeline definition must be provided. The request is saved as the pipeline's draft and replaces the previous draft; the published version is not changed until the pipeline is published. Nodes and processors are identified by name. Their ids are optional, are stored in the draft as sent, and have no effect until publish. Pipeline order cannot be changed via this API.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-pipeline_id"><code>pipeline_id</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Deletes an existing data pipeline. The order of remaining pipelines is automatically compacted after deletion.</td>
</tr>
<tr>
    <td><a href="#validate"><CopyableCode code="validate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Validates pipeline metadata (name uniqueness, route expression), processing group nodes (filter expression, processors), and/or router nodes (route condition expressions, route structure) without persisting anything. Always returns HTTP 200 with validation results. All fields in the request are optional — any omitted field or section is not validated and will only be checked at publish time.</td>
</tr>
<tr>
    <td><a href="#reorder"><CopyableCode code="reorder" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-pipelines"><code>pipelines</code></a></td>
    <td><a href="#parameter-movedPipelineId"><code>movedPipelineId</code></a></td>
    <td>Sets the execution order of all data pipelines by providing the complete final ordered list. Every existing pipeline must be included in the request.</td>
</tr>
<tr>
    <td><a href="#enable"><CopyableCode code="enable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-pipelineId"><code>pipelineId</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Enables an existing data pipeline so it actively processes log messages.</td>
</tr>
<tr>
    <td><a href="#disable"><CopyableCode code="disable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-pipelineId"><code>pipelineId</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Disables an existing data pipeline so it stops processing log messages.</td>
</tr>
<tr>
    <td><a href="#publish"><CopyableCode code="publish" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-pipelineId"><code>pipelineId</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td><a href="#parameter-autoCreateFieldStorageRules"><code>autoCreateFieldStorageRules</code></a></td>
    <td>Promotes the current draft version of a pipeline to published status. Runs full validation (including graph integrity checks) before publishing. On first publish, the pipeline is automatically enabled.</td>
</tr>
<tr>
    <td><a href="#discard_draft"><CopyableCode code="discard_draft" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-pipelineId"><code>pipelineId</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>If the pipeline has never been published (draft-only), the entire pipeline is deleted and remaining pipelines are reordered. If a published version exists, only the draft is discarded and the pipeline reverts to published state.</td>
</tr>
<tr>
    <td><a href="#update_metadata"><CopyableCode code="update_metadata" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-pipelineId"><code>pipelineId</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Updates the name and/or description of a pipeline regardless of its state (draft, published, or published_with_draft). At least one field must be provided. If the pipeline has a draft, the draft blob is also updated.</td>
</tr>
<tr>
    <td><a href="#test"><CopyableCode code="test" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-pipeline"><code>pipeline</code></a>, <a href="#parameter-sampleData"><code>sampleData</code></a></td>
    <td></td>
    <td>Executes sample data through a pipeline configuration (draft or published) and returns per-processing-group and per-processor transformation results. The pipeline configuration is validated before execution.</td>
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
<tr id="parameter-pipelineId">
    <td><CopyableCode code="pipelineId" /></td>
    <td><code>string</code></td>
    <td>Identifier of the data pipeline to update.</td>
</tr>
<tr id="parameter-pipeline_id">
    <td><CopyableCode code="pipeline_id" /></td>
    <td><code>string</code></td>
    <td>Identifier of the data pipeline to delete. (wire: pipelineId)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Sumo Logic deployment (au, ca, ch, de, eu, fed, in, jp, kr, us1, us2). Resolved from the SUMOLOGIC_ENVIRONMENT environment variable when it is set (x-stackQL-envVar, the same variable the Terraform provider reads); otherwise defaults to us2. A WHERE region = '...' value always takes precedence. (enum: &#91;au, ca, ch, de, eu, fed, in, jp, kr, us1, us2&#93;, default: us2, x-stackQL-envVar: SUMOLOGIC_ENVIRONMENT)</td>
</tr>
<tr id="parameter-autoCreateFieldStorageRules">
    <td><CopyableCode code="autoCreateFieldStorageRules" /></td>
    <td><code>boolean</code></td>
    <td>When true (default), automatically creates Field Storage Rules for all fields extracted by the pipeline's processors. Set to false to skip automatic creation (e.g. UI cherry-picking flows).</td>
</tr>
<tr id="parameter-movedPipelineId">
    <td><CopyableCode code="movedPipelineId" /></td>
    <td><code>string</code></td>
    <td>Identifier of the pipeline that was moved in the list.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns the full details of a data pipeline, including all processor groups and processors.

```sql
SELECT
id,
name,
created_by_user_id,
customer_id,
modified_by_user_id,
created_at,
description,
field_storage_rules_created,
health,
is_enabled,
modified_at,
nodes,
order,
pipeline_type,
route_expression,
state,
version
FROM sumologic.data_pipelines.pipelines
WHERE pipeline_id = '{{ pipeline_id }}' -- required
AND region = '{{ region }}' -- optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
;
```
</TabItem>
<TabItem value="list">

Returns all data pipelines for the customer, ordered by their execution order.

```sql
SELECT
id,
name,
created_by_user_id,
customer_id,
modified_by_user_id,
created_at,
description,
health,
is_enabled,
modified_at,
order,
pipeline_type,
route_expression,
state,
version
FROM sumologic.data_pipelines.pipelines
WHERE region = '{{ region }}' -- optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a new data pipeline with the specified processor groups. The pipeline order is assigned automatically by the system and the new pipeline is appended at the last position in the execution sequence. Use the reorder API to change the pipeline order after creation.

```sql
INSERT INTO sumologic.data_pipelines.pipelines (
name,
description,
pipeline_type,
is_enabled,
route_expression,
nodes,
region
)
SELECT 
'{{ name }}' /* required */,
'{{ description }}',
'{{ pipeline_type }}' /* required */,
{{ is_enabled }},
'{{ route_expression }}',
'{{ nodes }}' /* required */,
'{{ region }}'
RETURNING
id,
name,
created_by_user_id,
customer_id,
modified_by_user_id,
created_at,
description,
field_storage_rules_created,
health,
is_enabled,
modified_at,
nodes,
order,
pipeline_type,
route_expression,
state,
version
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: pipelines
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the pipelines resource.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the data pipeline.
    - name: description
      value: "{{ description }}"
      description: |
        Optional description of the data pipeline.
    - name: pipeline_type
      value: "{{ pipeline_type }}"
      description: |
        Determines which log messages this pipeline applies to. Valid values:
        1) route_based  - Applies to messages matching routeExpression.
      valid_values: ['route_based']
    - name: is_enabled
      value: {{ is_enabled }}
      description: |
        Whether the pipeline is active upon creation. Defaults to true.
      default: true
    - name: route_expression
      value: "{{ route_expression }}"
      description: |
        Sumo Logic query expression used to filter messages. Required when pipelineType is route_based, must be omitted otherwise.
    - name: nodes
      description: |
        List of pipeline nodes. Defines the nodes in the pipeline graph. Each node carries an outputs array defining its outgoing connections.
      value:
        - id: "{{ id }}"
          name: "{{ name }}"
          nodeType: "{{ nodeType }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="replace"
    values={[
        { label: 'replace', value: 'replace' }
    ]}
>
<TabItem value="replace">

Updates an existing data pipeline. The full pipeline definition must be provided. The request is saved as the pipeline's draft and replaces the previous draft; the published version is not changed until the pipeline is published. Nodes and processors are identified by name. Their ids are optional, are stored in the draft as sent, and have no effect until publish. Pipeline order cannot be changed via this API.

```sql
REPLACE sumologic.data_pipelines.pipelines
SET 
name = '{{ name }}',
description = '{{ description }}',
pipeline_type = '{{ pipeline_type }}',
is_enabled = {{ is_enabled }},
route_expression = '{{ route_expression }}',
nodes = '{{ nodes }}',
version = {{ version }}
WHERE 
pipeline_id = '{{ pipeline_id }}' --required
AND region = '{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
AND name = '{{ name }}' --required
AND nodes = '{{ nodes }}' --required
AND pipeline_type = '{{ pipeline_type }}' --required
AND version = '{{ version }}' --required
RETURNING
id,
name,
created_by_user_id,
customer_id,
modified_by_user_id,
created_at,
description,
field_storage_rules_created,
health,
is_enabled,
modified_at,
nodes,
order,
pipeline_type,
route_expression,
state,
version;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes an existing data pipeline. The order of remaining pipelines is automatically compacted after deletion.

```sql
DELETE FROM sumologic.data_pipelines.pipelines
WHERE pipeline_id = '{{ pipeline_id }}' --required
AND region = '{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="validate"
    values={[
        { label: 'validate', value: 'validate' },
        { label: 'reorder', value: 'reorder' },
        { label: 'enable', value: 'enable' },
        { label: 'disable', value: 'disable' },
        { label: 'publish', value: 'publish' },
        { label: 'discard_draft', value: 'discard_draft' },
        { label: 'update_metadata', value: 'update_metadata' },
        { label: 'test', value: 'test' }
    ]}
>
<TabItem value="validate">

Validates pipeline metadata (name uniqueness, route expression), processing group nodes (filter expression, processors), and/or router nodes (route condition expressions, route structure) without persisting anything. Always returns HTTP 200 with validation results. All fields in the request are optional — any omitted field or section is not validated and will only be checked at publish time.

```sql
EXEC sumologic.data_pipelines.pipelines.validate 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT) 
@@json=
'{
"pipelineId": "{{ pipelineId }}", 
"metadata": "{{ metadata }}", 
"nodes": "{{ nodes }}"
}'
;
```
</TabItem>
<TabItem value="reorder">

Sets the execution order of all data pipelines by providing the complete final ordered list. Every existing pipeline must be included in the request.

```sql
EXEC sumologic.data_pipelines.pipelines.reorder 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT), 
@movedPipelineId='{{ movedPipelineId }}' 
@@json=
'{
"pipelines": "{{ pipelines }}"
}'
;
```
</TabItem>
<TabItem value="enable">

Enables an existing data pipeline so it actively processes log messages.

```sql
EXEC sumologic.data_pipelines.pipelines.enable 
@pipelineId='{{ pipelineId }}' --required, 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
;
```
</TabItem>
<TabItem value="disable">

Disables an existing data pipeline so it stops processing log messages.

```sql
EXEC sumologic.data_pipelines.pipelines.disable 
@pipelineId='{{ pipelineId }}' --required, 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
;
```
</TabItem>
<TabItem value="publish">

Promotes the current draft version of a pipeline to published status. Runs full validation (including graph integrity checks) before publishing. On first publish, the pipeline is automatically enabled.

```sql
EXEC sumologic.data_pipelines.pipelines.publish 
@pipelineId='{{ pipelineId }}' --required, 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT), 
@autoCreateFieldStorageRules={{ autoCreateFieldStorageRules }}
;
```
</TabItem>
<TabItem value="discard_draft">

If the pipeline has never been published (draft-only), the entire pipeline is deleted and remaining pipelines are reordered. If a published version exists, only the draft is discarded and the pipeline reverts to published state.

```sql
EXEC sumologic.data_pipelines.pipelines.discard_draft 
@pipelineId='{{ pipelineId }}' --required, 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
;
```
</TabItem>
<TabItem value="update_metadata">

Updates the name and/or description of a pipeline regardless of its state (draft, published, or published_with_draft). At least one field must be provided. If the pipeline has a draft, the draft blob is also updated.

```sql
EXEC sumologic.data_pipelines.pipelines.update_metadata 
@pipelineId='{{ pipelineId }}' --required, 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT) 
@@json=
'{
"name": "{{ name }}", 
"description": "{{ description }}"
}'
;
```
</TabItem>
<TabItem value="test">

Executes sample data through a pipeline configuration (draft or published) and returns per-processing-group and per-processor transformation results. The pipeline configuration is validated before execution.

```sql
EXEC sumologic.data_pipelines.pipelines.test 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT) 
@@json=
'{
"pipeline": "{{ pipeline }}", 
"sampleData": "{{ sampleData }}", 
"messageSeparator": "{{ messageSeparator }}", 
"metadataFields": "{{ metadataFields }}"
}'
;
```
</TabItem>
</Tabs>
