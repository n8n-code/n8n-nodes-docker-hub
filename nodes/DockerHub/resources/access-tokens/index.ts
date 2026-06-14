import type { INodeProperties } from 'n8n-workflow';

export const accessTokensDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Access Tokens"
					]
				}
			},
			"options": [
				{
					"name": "GET v2 Access Tokens",
					"value": "GET v2 Access Tokens",
					"action": "Get a list of personal access tokens",
					"description": "Returns a paginated list of personal access tokens.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/access-tokens"
						}
					}
				},
				{
					"name": "POST v2 Access Tokens",
					"value": "POST v2 Access Tokens",
					"action": "Create a personal access token",
					"description": "Creates and returns a personal access token.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/access-tokens"
						}
					}
				},
				{
					"name": "DELETE v2 Access Tokens",
					"value": "DELETE v2 Access Tokens",
					"action": "Delete a personal access token",
					"description": "Deletes a personal access token permanently. This cannot be undone.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/access-tokens/{{$parameter[\"uuid\"]}}"
						}
					}
				},
				{
					"name": "PATCH v2 Access Tokens",
					"value": "PATCH v2 Access Tokens",
					"action": "Update a personal access token",
					"description": "Updates a personal access token partially. You can either update the\ntoken's label or enable/disable it.\n",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v2/access-tokens/{{$parameter[\"uuid\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/access-tokens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access Tokens"
					],
					"operation": [
						"GET v2 Access Tokens"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"default": 1,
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
						"Access Tokens"
					],
					"operation": [
						"GET v2 Access Tokens"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"default": 10,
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
						"Access Tokens"
					],
					"operation": [
						"GET v2 Access Tokens"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/access-tokens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access Tokens"
					],
					"operation": [
						"POST v2 Access Tokens"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scopes",
			"name": "scopes",
			"type": "json",
			"default": "[\n  \"repo:read\"\n]",
			"description": "Valid scopes: \"repo:admin\", \"repo:write\", \"repo:read\", \"repo:public_read\"\n",
			"routing": {
				"send": {
					"property": "scopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Access Tokens"
					],
					"operation": [
						"POST v2 Access Tokens"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Token Label",
			"name": "token_label",
			"type": "string",
			"default": "My read only token",
			"description": "Friendly name for you to identify the token.",
			"routing": {
				"send": {
					"property": "token_label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Access Tokens"
					],
					"operation": [
						"POST v2 Access Tokens"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/access-tokens/{uuid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access Tokens"
					],
					"operation": [
						"DELETE v2 Access Tokens"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v2/access-tokens/{uuid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access Tokens"
					],
					"operation": [
						"PATCH v2 Access Tokens"
					]
				}
			}
		},
		{
			"displayName": "Is Active",
			"name": "is_active",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "is_active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Access Tokens"
					],
					"operation": [
						"PATCH v2 Access Tokens"
					]
				}
			}
		},
		{
			"displayName": "Token Label",
			"name": "token_label",
			"type": "string",
			"default": "My read only token",
			"routing": {
				"send": {
					"property": "token_label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Access Tokens"
					],
					"operation": [
						"PATCH v2 Access Tokens"
					]
				}
			}
		},
];
