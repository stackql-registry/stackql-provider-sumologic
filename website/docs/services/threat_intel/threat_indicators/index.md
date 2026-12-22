--- 
title: threat_indicators
hide_title: false
hide_table_of_contents: false
keywords:
  - threat_indicators
  - threat_intel
  - sumologic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the threat_indicators resource in the sumologic threat_intel service using SQL"
custom_edit_url: null
image: /img/stackql-sumologic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>threat_indicators</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="threat_indicators" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="sumologic.threat_intel.threat_indicators" /></td></tr>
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

The indicator.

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
    <td>Unique identifier of the indicator, as 16 uppercase hex characters. (pattern: &lt;code&gt;^&#91;0-9A-F&#93;&#123;16&#125;$&lt;/code&gt;, example: 000000000000BC55)</td>
</tr>
<tr>
    <td><CopyableCode code="indicator_id" /></td>
    <td><code>string</code></td>
    <td>Identifier of the indicator. (wire: indicatorId)</td>
</tr>
<tr>
    <td><CopyableCode code="tenant_id" /></td>
    <td><code>string</code></td>
    <td>Hex-encoded tenant/customer identifier the indicator belongs to. (wire: tenantId)</td>
</tr>
<tr>
    <td><CopyableCode code="threat_source_id" /></td>
    <td><code>string</code></td>
    <td>Identifier of the threat source this indicator came from. (wire: threatSourceId)</td>
</tr>
<tr>
    <td><CopyableCode code="actor" /></td>
    <td><code>string</code></td>
    <td>The threat actor associated with this indicator, if known.</td>
</tr>
<tr>
    <td><CopyableCode code="confidence" /></td>
    <td><code>integer</code></td>
    <td>Effective confidence. Not every source reports one.</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When this indicator record was first created. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>string</code></td>
    <td>Source-provided custom metadata, as a stringified JSON object. Absent or null when the indicator has none. </td>
</tr>
<tr>
    <td><CopyableCode code="imported_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the indicator was imported from its source. (wire: importedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="indicator_type" /></td>
    <td><code>string</code></td>
    <td>Indicator type as stored at ingest, returned as-is (e.g. ipv4-addr, domain-name, url, file:hashes.MD5, email-addr, etc.).  (example: ipv4-addr) (wire: indicatorType)</td>
</tr>
<tr>
    <td><CopyableCode code="indicator_value" /></td>
    <td><code>string</code></td>
    <td>The indicator's raw value (e.g. an IP address, domain, or hash). (wire: indicatorValue)</td>
</tr>
<tr>
    <td><CopyableCode code="modified_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When this indicator record was last modified. (wire: modifiedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code>string</code></td>
    <td>Source display name.</td>
</tr>
<tr>
    <td><CopyableCode code="threat_type" /></td>
    <td><code>string</code></td>
    <td>The category of threat this indicator represents. (example: Malware C2) (wire: threatType)</td>
</tr>
<tr>
    <td><CopyableCode code="valid_from" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the indicator becomes valid, if the source reports one. (wire: validFrom)</td>
</tr>
<tr>
    <td><CopyableCode code="valid_until" /></td>
    <td><code>string (date-time)</code></td>
    <td>null means the indicator never expires. (wire: validUntil)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

A page of matching indicators.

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
    <td>Elasticsearch document id (see IndicatorIndexMapping.documentIdFor in threat-indicator-redis-consumer): `&#123;threatSourceId&#125;&#95;&#123;uppercase hex SHA-256 of threatKeySha+indicatorType&#125;`. threatSourceId here is plain decimal, not hex -- this is not the hex-encoded database primary key convention, use primaryDbId for that.  (example: 15090_9F86D081884C7D659A2FEAA0C55AD015A3BF4F1B2B0B822CD15D6C15B0F00A08)</td>
</tr>
<tr>
    <td><CopyableCode code="indicator_id" /></td>
    <td><code>string</code></td>
    <td>The identifier populated by the collector/source at ingestion time -- this, not id, is the stable business/dedupe key for the indicator. Deliberately kept separate from id, which is an internal Elasticsearch document key derived from threatSourceId plus a content hash and is not something the originating collector assigns.  (wire: indicatorId)</td>
</tr>
<tr>
    <td><CopyableCode code="primary_db_id" /></td>
    <td><code>string</code></td>
    <td>Numeric database primary key, hex-encoded to 16 uppercase characters (zero-padded) per Sumo Logic's standard ID convention. Field name matches the primaryDbId field on the ES document (see threat-indicator-redis-consumer's IndicatorIndexMapping).  (pattern: &lt;code&gt;^&#91;0-9A-F&#93;&#123;16&#125;$&lt;/code&gt;, example: 000000000000BC55) (wire: primaryDbId)</td>
</tr>
<tr>
    <td><CopyableCode code="tenant_id" /></td>
    <td><code>string</code></td>
    <td>Hex-encoded tenant/customer identifier the indicator belongs to. (wire: tenantId)</td>
</tr>
<tr>
    <td><CopyableCode code="threat_source_id" /></td>
    <td><code>string</code></td>
    <td>Foreign key to the tenant_sources row this indicator came from. (wire: threatSourceId)</td>
</tr>
<tr>
    <td><CopyableCode code="actor" /></td>
    <td><code>string</code></td>
    <td>The threat actor associated with this indicator, if known.</td>
</tr>
<tr>
    <td><CopyableCode code="confidence" /></td>
    <td><code>integer</code></td>
    <td>Effective confidence (override value if set, else source value).</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When this indicator record was first created. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="imported_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the indicator was imported from its source. (wire: importedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="indicator_type" /></td>
    <td><code>string</code></td>
    <td>Indicator type as stored at ingest, returned as-is (e.g. ipv4-addr, domain-name, url, file:hashes.MD5, email-addr, etc.).  (example: ipv4-addr) (wire: indicatorType)</td>
</tr>
<tr>
    <td><CopyableCode code="indicator_value" /></td>
    <td><code>string</code></td>
    <td>The indicator's raw value (e.g. an IP address, domain, or hash). (wire: indicatorValue)</td>
</tr>
<tr>
    <td><CopyableCode code="modified_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When this indicator record was last modified. (wire: modifiedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code>string</code></td>
    <td>Source display name.</td>
</tr>
<tr>
    <td><CopyableCode code="threat_type" /></td>
    <td><code>string</code></td>
    <td>The category of threat this indicator represents. (example: Malware C2) (wire: threatType)</td>
</tr>
<tr>
    <td><CopyableCode code="valid_from" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the indicator becomes valid, if the source reports one. (wire: validFrom)</td>
</tr>
<tr>
    <td><CopyableCode code="valid_until" /></td>
    <td><code>string (date-time)</code></td>
    <td>null means the indicator never expires. (wire: validUntil)</td>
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
    <td></td>
    <td>Returns the threat indicator with the given id.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a></td>
    <td><a href="#parameter-q"><code>q</code></a>, <a href="#parameter-indicator_type"><code>indicator_type</code></a>, <a href="#parameter-source"><code>source</code></a>, <a href="#parameter-begin_confidence"><code>begin_confidence</code></a>, <a href="#parameter-end_confidence"><code>end_confidence</code></a>, <a href="#parameter-sort"><code>sort</code></a>, <a href="#parameter-page"><code>page</code></a>, <a href="#parameter-size"><code>size</code></a></td>
    <td>Paginated listing of threat indicators (IOCs) ingested from custom, tenant-configured sources. Supports free-text search on indicatorValue, filtering by type/source/confidence, and sorting.</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-id"><code>id</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Overrides the confidence and/or the expiration of the indicator with the provided id (Requires ManageThreatIntelDataStore otherwise 403). Applied asynchronously, so two updates sent before the first has been applied can revert each other.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-id"><code>id</code></a>, <a href="#parameter-region"><code>region</code></a></td>
    <td></td>
    <td>Deletes the indicator with provided ID.</td>
</tr>
<tr>
    <td><a href="#bulk_delete"><CopyableCode code="bulk_delete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-ids"><code>ids</code></a></td>
    <td></td>
    <td>Deletes the indicators with the provided IDs, up to a limit of 100 per call. The call succeeds (200) even if some ids fail; inspect each result. An id with no active indicator for the caller's tenant (unknown, already deleted, or belonging to another tenant) is reported as failed with validation:unknown_indicator_id, unlike the single delete, which is idempotent.</td>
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
    <td>The id of the indicator. (example: 000000000000BC55)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Sumo Logic deployment (au, ca, ch, de, eu, fed, in, jp, kr, us1, us2). Resolved from the SUMOLOGIC_ENVIRONMENT environment variable when it is set (x-stackQL-envVar, the same variable the Terraform provider reads); otherwise defaults to us2. A WHERE region = '...' value always takes precedence. (enum: &#91;au, ca, ch, de, eu, fed, in, jp, kr, us1, us2&#93;, default: us2, x-stackQL-envVar: SUMOLOGIC_ENVIRONMENT)</td>
</tr>
<tr id="parameter-begin_confidence">
    <td><CopyableCode code="begin_confidence" /></td>
    <td><code>integer</code></td>
    <td>Inclusive lower bound on effective confidence. Range queries via operators are not supported; range filtering is expressed as beginConfidence/endConfidence query parameters, both inclusive. If both beginConfidence and endConfidence are supplied, beginConfidence must be &lt;= endConfidence or the server returns 400 validation:invalid_confidence_range.  (wire: beginConfidence)</td>
</tr>
<tr id="parameter-end_confidence">
    <td><CopyableCode code="end_confidence" /></td>
    <td><code>integer</code></td>
    <td>Inclusive upper bound on effective confidence. Range queries via operators are not supported; range filtering is expressed as beginConfidence/endConfidence query parameters, both inclusive. If both beginConfidence and endConfidence are supplied, endConfidence must be &gt;= beginConfidence or the server returns 400 validation:invalid_confidence_range.  (wire: endConfidence)</td>
</tr>
<tr id="parameter-indicator_type">
    <td><CopyableCode code="indicator_type" /></td>
    <td><code>array</code></td>
    <td>Filter to one or more indicator types (OR semantics within the param). Values are matched exactly against the stored indicatorType.  (wire: indicatorType)</td>
</tr>
<tr id="parameter-page">
    <td><CopyableCode code="page" /></td>
    <td><code>integer</code></td>
    <td>Zero-based page number. page * size must not exceed the maximum allowed pagination depth (50000, e.g. up to page 500 at the maximum size of 100), or the server returns 400 validation:invalid_pagination_depth. </td>
</tr>
<tr id="parameter-q">
    <td><CopyableCode code="q" /></td>
    <td><code>string</code></td>
    <td>Free-text, case-insensitive match against `indicatorValue` only (substring, prefix, exact, or wildcard). Does not match `threatType` in the MVP.  (example: 192.168.1)</td>
</tr>
<tr id="parameter-size">
    <td><CopyableCode code="size" /></td>
    <td><code>integer</code></td>
    <td>Requested page size. The server may cap the effective size below the requested value. See PageParam for the combined page * size depth limit. </td>
</tr>
<tr id="parameter-sort">
    <td><CopyableCode code="sort" /></td>
    <td><code>string</code></td>
    <td>Single sort param, per the guideline's sortBy convention: ascending by default, prefix the field name with - for descending. Only one sort field is supported per request. Defaults to -modifiedAt (i.e. modifiedAt descending). For validUntil, indicators that never expire (null) sort as furthest in the future: last when ascending, first when descending. </td>
</tr>
<tr id="parameter-source">
    <td><CopyableCode code="source" /></td>
    <td><code>array</code></td>
    <td>Filter to one or more source Names - OR within the param; AND with other filters. </td>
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

Returns the threat indicator with the given id.

```sql
SELECT
id,
indicator_id,
tenant_id,
threat_source_id,
actor,
confidence,
created_at,
fields,
imported_at,
indicator_type,
indicator_value,
modified_at,
source,
threat_type,
valid_from,
valid_until
FROM sumologic.threat_intel.threat_indicators
WHERE id = '{{ id }}' -- required
AND region = '{{ region }}' -- optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
;
```
</TabItem>
<TabItem value="list">

Paginated listing of threat indicators (IOCs) ingested from custom, tenant-configured sources. Supports free-text search on indicatorValue, filtering by type/source/confidence, and sorting.

```sql
SELECT
id,
indicator_id,
primary_db_id,
tenant_id,
threat_source_id,
actor,
confidence,
created_at,
imported_at,
indicator_type,
indicator_value,
modified_at,
source,
threat_type,
valid_from,
valid_until
FROM sumologic.threat_intel.threat_indicators
WHERE region = '{{ region }}' -- optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
AND q = '{{ q }}'
AND indicator_type = '{{ indicator_type }}'
AND source = '{{ source }}'
AND begin_confidence = '{{ begin_confidence }}'
AND end_confidence = '{{ end_confidence }}'
AND sort = '{{ sort }}'
AND page = '{{ page }}'
AND size = '{{ size }}'
;
```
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

Overrides the confidence and/or the expiration of the indicator with the provided id (Requires ManageThreatIntelDataStore otherwise 403). Applied asynchronously, so two updates sent before the first has been applied can revert each other.

```sql
REPLACE sumologic.threat_intel.threat_indicators
SET 
confidence = {{ confidence }},
valid_until = '{{ valid_until }}'
WHERE 
id = '{{ id }}' --required
AND region = '{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
RETURNING
id,
status;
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

Deletes the indicator with provided ID.

```sql
DELETE FROM sumologic.threat_intel.threat_indicators
WHERE id = '{{ id }}' --required
AND region = '{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT)
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="bulk_delete"
    values={[
        { label: 'bulk_delete', value: 'bulk_delete' }
    ]}
>
<TabItem value="bulk_delete">

Deletes the indicators with the provided IDs, up to a limit of 100 per call. The call succeeds (200) even if some ids fail; inspect each result. An id with no active indicator for the caller's tenant (unknown, already deleted, or belonging to another tenant) is reported as failed with validation:unknown_indicator_id, unlike the single delete, which is idempotent.

```sql
EXEC sumologic.threat_intel.threat_indicators.bulk_delete 
@region='{{ region }}' --optional (defaults to us2; or set SUMOLOGIC_ENVIRONMENT) 
@@json=
'{
"ids": "{{ ids }}"
}'
;
```
</TabItem>
</Tabs>
