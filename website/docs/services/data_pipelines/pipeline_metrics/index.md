--- 
title: pipeline_metrics
hide_title: false
hide_table_of_contents: false
keywords:
  - pipeline_metrics
  - data_pipelines
  - sumologic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the pipeline_metrics resource in the sumologic data_pipelines service using SQL"
custom_edit_url: null
image: /img/stackql-sumologic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>pipeline_metrics</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="pipeline_metrics" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="sumologic.data_pipelines.pipeline_metrics" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Summary and per-pipeline metrics for the returned time range.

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
    <td><CopyableCode code="pipeline_id" /></td>
    <td><code>string</code></td>
    <td>Hexadecimal identifier of the pipeline. (wire: pipelineId)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Metrics availability. available means data was found, though some values may be null. no_data means no data was recorded for the time range. unavailable means metrics could not be retrieved. Treat unrecognized statuses as unavailable. (pattern: &lt;code&gt;^(available|no_data|unavailable)$&lt;/code&gt;, x-pattern-message: Must be one of: available, no_data, unavailable.)</td>
</tr>
<tr>
    <td><CopyableCode code="volume" /></td>
    <td><code>object</code></td>
    <td>Pipeline volume metrics, or null when the status is no_data or unavailable. (x-field-extra-annotation: @com.fasterxml.jackson.annotation.JsonInclude(com.fasterxml.jackson.annotation.JsonInclude.Include.ALWAYS))</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a></td>
    <td><a href="#parameter-range"><code>range</code></a>, <a href="#parameter-end_time"><code>end_time</code></a></td>
    <td>Returns summary and per-pipeline volume metrics for your organization, including disabled and unpublished pipelines, in execution order. Requires ViewPipelines permission. Metrics are approximate and recent values may change. Allow at least 20 seconds between requests.</td>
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
<tr id="parameter-end_time">
    <td><CopyableCode code="end_time" /></td>
    <td><code>string</code></td>
    <td>End of the time range as an RFC 3339 timestamp with seconds and a time zone, such as 2026-09-30T12:00:00Z. Defaults to the current time and is rounded down to the start of the minute. Must not be in the future. The entire time range must fall within the past 48 hours. (wire: endTime)</td>
</tr>
<tr id="parameter-range">
    <td><CopyableCode code="range" /></td>
    <td><code>string</code></td>
    <td>Time range ending at endTime. Supported values are 1m, 5m, 1h, and 24h. Defaults to 24h.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Returns summary and per-pipeline volume metrics for your organization, including disabled and unpublished pipelines, in execution order. Requires ViewPipelines permission. Metrics are approximate and recent values may change. Allow at least 20 seconds between requests.

```sql
SELECT
pipeline_id,
status,
volume
FROM sumologic.data_pipelines.pipeline_metrics
WHERE region = '{{ region }}' -- optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
AND range = '{{ range }}'
AND end_time = '{{ end_time }}'
;
```
</TabItem>
</Tabs>
