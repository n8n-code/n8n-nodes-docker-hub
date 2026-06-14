import type { INodeProperties } from 'n8n-workflow';

export const scimDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					]
				}
			},
			"options": [
				{
					"name": "GET v2 Scim 2 0 Resource Types",
					"value": "GET v2 Scim 2 0 Resource Types",
					"action": "List resource types",
					"description": "Returns all resource types supported for the SCIM configuration.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/scim/2.0/ResourceTypes"
						}
					}
				},
				{
					"name": "GET v2 Scim 2 0 Schemas",
					"value": "GET v2 Scim 2 0 Schemas",
					"action": "List schemas",
					"description": "Returns all schemas supported for the SCIM configuration.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/scim/2.0/Schemas"
						}
					}
				},
				{
					"name": "GET v2 Scim 2 0 Service Provider Config",
					"value": "GET v2 Scim 2 0 Service Provider Config",
					"action": "Get service provider config",
					"description": "Returns a service provider config for Docker's configuration.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/scim/2.0/ServiceProviderConfig"
						}
					}
				},
				{
					"name": "GET v2 Scim 2 0 Users",
					"value": "GET v2 Scim 2 0 Users",
					"action": "List users",
					"description": "List users, returns paginated users for an organization. Use `startIndex`\nand `count` query parameters to receive paginated results.\n\n**Sorting:**<br>\nSorting lets you to specify the order of returned resources by specifying\na combination of `sortBy` and `sortOrder` query parameters.\n\nThe `sortBy` parameter specifies the attribute whose value will be used\nto order the returned responses. The `sortOrder` parameter defines the\norder in which the `sortBy` parameter is applied. Allowed values are\n\"ascending\" and \"descending\".\n\n**Filtering:**<br>\nYou can request a subset of resources by specifying the `filter` query\nparameter containing a filter expression. Attribute names and attribute\noperators used in filters are case insensitive. The filter parameter\nmust contain at least one valid expression. Each expression must contain\nan attribute name followed by an attribute operator and an optional\nvalue.\n\nSupported operators are listed below.\n\n- `eq` equal\n- `ne` not equal\n- `co` contains\n- `sw` starts with\n- `and` Logical \"and\"\n- `or` Logical \"or\"\n- `not` \"Not\" function\n- `()` Precedence grouping\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/scim/2.0/Users"
						}
					}
				},
				{
					"name": "POST v2 Scim 2 0 Users",
					"value": "POST v2 Scim 2 0 Users",
					"action": "Create user",
					"description": "Creates a user. If the user already exists by email, they are assigned\nto the organization on the \"company\" team.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/scim/2.0/Users"
						}
					}
				},
				{
					"name": "PUT v2 Scim 2 0 Users",
					"value": "PUT v2 Scim 2 0 Users",
					"action": "Update a user",
					"description": "Updates a user. Use this route to change the user's name, activate,\nand deactivate the user.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/scim/2.0/Users/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/scim/2.0/ResourceTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Resource Types"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/scim/2.0/Schemas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Schemas"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/scim/2.0/ServiceProviderConfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Service Provider Config"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/scim/2.0/Users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "Start Index",
			"name": "startIndex",
			"description": "",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "startIndex",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "",
			"default": "userName eq \"jon.snow@docker.com\"",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "attributes",
			"description": "Comma delimited list of attributes to limit to in the response.",
			"default": "userName,displayName",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "attributes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "Sort Order",
			"name": "sortOrder",
			"default": "ascending",
			"type": "options",
			"options": [
				{
					"name": "Ascending",
					"value": "ascending"
				},
				{
					"name": "Descending",
					"value": "descending"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sortOrder",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sortBy",
			"description": "User attribute to sort by.",
			"default": "userName",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sortBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"GET v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/scim/2.0/Users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"POST v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/scim/2.0/Users<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"POST v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/scim/2.0/Users/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"PUT v2 Scim 2 0 Users"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/scim/2.0/Users/{id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scim"
					],
					"operation": [
						"PUT v2 Scim 2 0 Users"
					]
				}
			}
		},
];
