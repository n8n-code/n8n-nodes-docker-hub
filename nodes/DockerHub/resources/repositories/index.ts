import type { INodeProperties } from 'n8n-workflow';

export const repositoriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Repositories"
					]
				}
			},
			"options": [
				{
					"name": "GET v2 Namespaces Repositories Tags",
					"value": "GET v2 Namespaces Repositories Tags",
					"action": "List repository tags",
					"description": "List repository tags",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/namespaces/{{$parameter[\"namespace\"]}}/repositories/{{$parameter[\"repository\"]}}/tags"
						}
					}
				},
				{
					"name": "HEAD v2 Namespaces Repositories Tags",
					"value": "HEAD v2 Namespaces Repositories Tags",
					"action": "Check repository tags",
					"description": "Check repository tags",
					"routing": {
						"request": {
							"method": "HEAD",
							"url": "=/v2/namespaces/{{$parameter[\"namespace\"]}}/repositories/{{$parameter[\"repository\"]}}/tags"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/namespaces/{namespace}/repositories/{repository}/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Repositories"
					],
					"operation": [
						"GET v2 Namespaces Repositories Tags"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page number to get. Defaults to 1.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Repositories"
					],
					"operation": [
						"GET v2 Namespaces Repositories Tags"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "Number of items to get per page. Defaults to 10. Max of 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Repositories"
					],
					"operation": [
						"GET v2 Namespaces Repositories Tags"
					]
				}
			}
		},
		{
			"displayName": "HEAD /v2/namespaces/{namespace}/repositories/{repository}/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Repositories"
					],
					"operation": [
						"HEAD v2 Namespaces Repositories Tags"
					]
				}
			}
		},
];
