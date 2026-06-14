import type { INodeProperties } from 'n8n-workflow';

export const authenticationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					]
				}
			},
			"options": [
				{
					"name": "Post Users 2 FA Login",
					"value": "Post Users 2 FA Login",
					"action": "Second factor authentication.",
					"description": "When user has 2FA enabled, this is the second call to perform after\n`/v2/users/login` call.\n\nCreates and returns a bearer token in JWT format that you can use to authenticate with Docker Hub APIs.\n\nThe returned token is used in the HTTP Authorization header like `Authorization: Bearer {TOKEN}`.\n\nMost Docker Hub APIs require this token either to consume or to get detailed information. For example, to list images in a private repository.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/users/2fa-login"
						}
					}
				},
				{
					"name": "Post Users Login",
					"value": "Post Users Login",
					"action": "Create an authentication token",
					"description": "Creates and returns a bearer token in JWT format that you can use to\nauthenticate with Docker Hub APIs.\n\nThe returned token is used in the HTTP Authorization header like `Authorization: Bearer {TOKEN}`.\n\nMost Docker Hub APIs require this token either to consume or to get detailed information. For example, to list images in a private repository.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/users/login"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/users/2fa-login",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"Post Users 2 FA Login"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Code",
			"name": "code",
			"type": "string",
			"default": 123456,
			"description": "The Time-based One-Time Password of the Docker Hub account to authenticate with.",
			"routing": {
				"send": {
					"property": "code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"Post Users 2 FA Login"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Login 2 Fa Token",
			"name": "login_2fa_token",
			"type": "string",
			"default": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c",
			"description": "The intermediate 2FA token returned from `/v2/users/login` API.",
			"routing": {
				"send": {
					"property": "login_2fa_token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"Post Users 2 FA Login"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/users/login",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"Post Users Login"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "hunter2",
			"description": "The password or personal access token (PAT) of the Docker Hub account to authenticate with.",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"Post Users Login"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "username",
			"type": "string",
			"default": "myusername",
			"description": "The username of the Docker Hub account to authenticate with.",
			"routing": {
				"send": {
					"property": "username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"Post Users Login"
					]
				}
			}
		},
];
