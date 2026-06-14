import type { INodeProperties } from 'n8n-workflow';

export const imagesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					]
				}
			},
			"options": [
				{
					"name": "Post Namespaces Delete Images",
					"value": "Post Namespaces Delete Images",
					"action": "Delete images",
					"description": "Deletes one or more images within a namespace. This is currently limited to a single \nrepository.\n\nIf you attempt to delete images that are marked as active or are currently tagged, the deletion does not happen and it displays the warnings.\nTo continue with the deletion, you must ignore these warnings by putting them in the `ignore_warnings` property.\n\nDeleting a currently tagged image deletes the tag from the repository.\n\nYou cannot ignore errors. It is not possible to directly delete children of multi-arch images.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/namespaces/{{$parameter[\"namespace\"]}}/delete-images"
						}
					}
				},
				{
					"name": "Get Namespaces Repositories Images",
					"value": "Get Namespaces Repositories Images",
					"action": "Get details of repository's images",
					"description": "Gets details on the images in a repository.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/namespaces/{{$parameter[\"namespace\"]}}/repositories/{{$parameter[\"repository\"]}}/images"
						}
					}
				},
				{
					"name": "Get Namespaces Repositories Images Summary",
					"value": "Get Namespaces Repositories Images Summary",
					"action": "Get summary of repository's images",
					"description": "Gets the number of images in a repository and the number of images\ncounted as active and inactive.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/namespaces/{{$parameter[\"namespace\"]}}/repositories/{{$parameter[\"repository\"]}}/images-summary"
						}
					}
				},
				{
					"name": "Get Namespaces Repositories Images Tags",
					"value": "Get Namespaces Repositories Images Tags",
					"action": "Get image's tags",
					"description": "Gets current and historical tags for an image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/namespaces/{{$parameter[\"namespace\"]}}/repositories/{{$parameter[\"repository\"]}}/images/{{$parameter[\"digest\"]}}/tags"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/namespaces/{namespace}/delete-images",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Post Namespaces Delete Images"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "namespace",
			"required": true,
			"description": "Namespace of the repository.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Post Namespaces Delete Images"
					]
				}
			}
		},
		{
			"displayName": "Active From",
			"name": "active_from",
			"type": "string",
			"default": "2020-12-01T12:00:00Z",
			"description": "Sets the time from which an image must have been pushed or pulled to\nbe counted as active.\n\nDefaults to 1 month before the current time.\n",
			"routing": {
				"send": {
					"property": "active_from",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Post Namespaces Delete Images"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "dry_run",
			"type": "boolean",
			"default": false,
			"description": "If `true` then will check and return errors and unignored warnings for the deletion request but will not delete any images.",
			"routing": {
				"send": {
					"property": "dry_run",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Post Namespaces Delete Images"
					]
				}
			}
		},
		{
			"displayName": "Ignore Warnings",
			"name": "ignore_warnings",
			"type": "json",
			"default": "[\n  {\n    \"digest\": \"sha256:1234567890abcdefghijklmnopqrstuvwxyz1234567890abcdefghijklmnopqr\",\n    \"repository\": \"myrepo\",\n    \"tags\": [\n      \"latest\"\n    ],\n    \"warning\": \"current_tag\"\n  }\n]",
			"description": "Warnings to ignore. If a warning is not ignored then no deletions will happen and the \nwarning is returned in the response.\n\nThese warnings include:\n\n- is_active: warning when attempting to delete an image that is marked as active.\n- current_tag: warning when attempting to delete an image that has one or more current \ntags in the repository.\n\nWarnings can be copied from the response to the request.\n",
			"routing": {
				"send": {
					"property": "ignore_warnings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Post Namespaces Delete Images"
					]
				}
			}
		},
		{
			"displayName": "Manifests",
			"name": "manifests",
			"type": "json",
			"default": "[\n  {\n    \"digest\": \"sha256:1234567890abcdefghijklmnopqrstuvwxyz1234567890abcdefghijklmnopqr\",\n    \"repository\": \"myrepo\"\n  }\n]",
			"description": "Image manifests to delete.",
			"routing": {
				"send": {
					"property": "manifests",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Post Namespaces Delete Images"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/namespaces/{namespace}/repositories/{repository}/images",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "namespace",
			"required": true,
			"description": "Namespace of the repository.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images"
					]
				}
			}
		},
		{
			"displayName": "Repository",
			"name": "repository",
			"required": true,
			"description": "Name of the repository.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Filters to only show images of this status.",
			"default": "active",
			"type": "options",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Inactive",
					"value": "inactive"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images"
					]
				}
			}
		},
		{
			"displayName": "Currently Tagged",
			"name": "currently_tagged",
			"description": "Filters to only show images with:\n- `true`: at least 1 current tag.\n- `false`: no current tags.\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "currently_tagged",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images"
					]
				}
			}
		},
		{
			"displayName": "Ordering",
			"name": "ordering",
			"description": "Orders the results by this property.\n\nPrefixing with `-` sorts by descending order.\n",
			"default": "last_activity",
			"type": "options",
			"options": [
				{
					"name": "Last Activity",
					"value": "last_activity"
				},
				{
					"name": "Last Activity",
					"value": "-last_activity"
				},
				{
					"name": "Digest",
					"value": "digest"
				},
				{
					"name": "Digest",
					"value": "-digest"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "ordering",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images"
					]
				}
			}
		},
		{
			"displayName": "Active From",
			"name": "active_from",
			"description": "Sets the time from which an image must have been pushed or pulled to\nbe counted as active.\n\nDefaults to 1 month before the current time.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "active_from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images"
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
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "Number of images to get per page. Defaults to 10. Max of 100.",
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
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/namespaces/{namespace}/repositories/{repository}/images-summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Summary"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "namespace",
			"required": true,
			"description": "Namespace of the repository.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Summary"
					]
				}
			}
		},
		{
			"displayName": "Repository",
			"name": "repository",
			"required": true,
			"description": "Name of the repository.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Summary"
					]
				}
			}
		},
		{
			"displayName": "Active From",
			"name": "active_from",
			"description": "Sets the time from which an image must have been pushed or pulled to\nbe counted as active.\n\nDefaults to 1 month before the current time.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "active_from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Summary"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/namespaces/{namespace}/repositories/{repository}/images/{digest}/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Tags"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "namespace",
			"required": true,
			"description": "Namespace of the repository.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Tags"
					]
				}
			}
		},
		{
			"displayName": "Repository",
			"name": "repository",
			"required": true,
			"description": "Name of the repository.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Tags"
					]
				}
			}
		},
		{
			"displayName": "Digest",
			"name": "digest",
			"required": true,
			"description": "Digest of the image.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Tags"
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
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Tags"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "Number of images to get per page. Defaults to 10. Max of 100.",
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
						"Images"
					],
					"operation": [
						"Get Namespaces Repositories Images Tags"
					]
				}
			}
		},
];
