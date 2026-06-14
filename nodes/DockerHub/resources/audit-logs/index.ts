import type { INodeProperties } from 'n8n-workflow';

export const auditLogsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					]
				}
			},
			"options": [
				{
					"name": "Audit Logs Get Audit Logs",
					"value": "Audit Logs Get Audit Logs",
					"action": "Returns list of audit log  events.",
					"description": "Get audit log events for a given namespace.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/auditlogs/{{$parameter[\"account\"]}}"
						}
					}
				},
				{
					"name": "Audit Logs Get Audit Actions",
					"value": "Audit Logs Get Audit Actions",
					"action": "Returns list of audit log actions.",
					"description": "Get audit log actions for a namespace to be used as a filter for querying audit events.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/auditlogs/{{$parameter[\"account\"]}}/actions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/auditlogs/{account}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"required": true,
			"description": "Namespace to query audit logs for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"description": "action name one of [\"repo.tag.push\", ...]. Optional parameter to filter specific audit log actions.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "name. Optional parameter to filter audit log events to a specific name. For repository events, this is the name of the repository. For organization events, this is the name of the organization. For team member events, this is the username of the team member.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Actor",
			"name": "actor",
			"description": "actor name. Optional parameter to filter audit log events to the specific user who triggered the event.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "actor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"description": "Start of the time window you wish to query audit events for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"description": "End of the time window you wish to query audit events for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "page - specify page number. Page number to get.",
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
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "page_size - specify page size. Number of events to return per page.",
			"default": 25,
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
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/auditlogs/{account}/actions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Actions"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"required": true,
			"description": "Namespace to query audit log actions for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Audit Logs Get Audit Actions"
					]
				}
			}
		},
];
