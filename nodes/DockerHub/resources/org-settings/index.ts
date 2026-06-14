import type { INodeProperties } from 'n8n-workflow';

export const orgSettingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Org Settings"
					]
				}
			},
			"options": [
				{
					"name": "GET v2 Orgs Settings",
					"value": "GET v2 Orgs Settings",
					"action": "Get organization settings",
					"description": "Returns organization settings by name.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/orgs/{{$parameter[\"name\"]}}/settings"
						}
					}
				},
				{
					"name": "PUT v2 Orgs Settings",
					"value": "PUT v2 Orgs Settings",
					"action": "Update organization settings",
					"description": "Updates an organization's settings. Some settings are only used when the\norganization is on a business plan.\n\n***Only users in the \"owners\" group of the organization can use this endpoint.***\n\nThe following settings are only used on a business plan:\n- `restricted_images`\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/orgs/{{$parameter[\"name\"]}}/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/orgs/{name}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Org Settings"
					],
					"operation": [
						"GET v2 Orgs Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/orgs/{name}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Org Settings"
					],
					"operation": [
						"PUT v2 Orgs Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Restricted Images",
			"name": "restricted_images",
			"type": "json",
			"default": "{\n  \"allow_official_images\": true,\n  \"allow_verified_publishers\": true,\n  \"enabled\": true\n}",
			"routing": {
				"send": {
					"property": "restricted_images",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Org Settings"
					],
					"operation": [
						"PUT v2 Orgs Settings"
					]
				}
			}
		},
];
