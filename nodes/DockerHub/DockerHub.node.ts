import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { authenticationDescription } from './resources/authentication';
import { accessTokensDescription } from './resources/access-tokens';
import { imagesDescription } from './resources/images';
import { auditLogsDescription } from './resources/audit-logs';
import { orgSettingsDescription } from './resources/org-settings';
import { repositoriesDescription } from './resources/repositories';
import { scimDescription } from './resources/scim';

export class DockerHub implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Docker Hub',
                name: 'N8nDevDockerHub',
                icon: { light: 'file:./docker-hub.png', dark: 'file:./docker-hub.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Docker Hub: Docker\'s service for finding and sharing container images.',
                defaults: { name: 'Docker Hub' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDockerHubApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Authentication",
					"value": "Authentication",
					"description": "Most Docker Hub API endpoints require you to authenticate using your\nDocker credentials before using them.\n\nAdditionally, similar to the Docker Hub UI features, API endpoint responses may vary depending \non your plan (Free, Pro, or Team) and your account's permissions.\n\nTo learn more about the features available in each plan and to upgrade your existing plan, see [Docker Pricing](https://www.docker.com/pricing).\n"
				},
				{
					"name": "Access Tokens",
					"value": "Access Tokens",
					"description": "The Personal Access Token endpoints lets you manage personal access tokens. For more \ninformation, see [Access Tokens](https://docs.docker.com/docker-hub/access-tokens/).\n\nYou can use a personal access token instead of a password in the [Docker CLI](https://docs.docker.com/engine/reference/commandline/cli/) \nor in the [Create an authentication token](#operation/PostUsersLogin) route to obtain a bearer \ntoken.\n\n### Scopes\n\nFor each scope grouping (in this case \"repo\"), you only need to define 1 scope as any lower \nscopes are assumed. For example: If you define `repo:write`, the API assumes the scope of both \n`repo:read` *and* `repo:public_read` as well. If you were to define both `repo:write` *and* \n`repo:read`, then `repo:read` is assumed by `repo:write` and ignored.\n\n***Treat your personal access token like your password and keep it secret. You cannot retrieve \nyour token after it is generated.***\n"
				},
				{
					"name": "Images",
					"value": "Images",
					"description": "The Advanced Image Management API endpoints allow you to manage Docker\nimages across all repositories.\n\nFor more information, see [Advanced Image Management dashboard](https://docs.docker.com/docker-hub/image-management/).\n"
				},
				{
					"name": "Audit Logs",
					"value": "Audit Logs",
					"description": "The Audit Logs API endpoints allow you to query audit log events across a\nnamespace.\n\nFor more information, see [Audit Log](https://docs.docker.com/docker-hub/audit-log/)\n"
				},
				{
					"name": "Org Settings",
					"value": "Org Settings",
					"description": "The Org Settings API endpoints allow you to manage your organization's\nsettings.\n"
				},
				{
					"name": "Repositories",
					"value": "Repositories",
					"description": "The repository endpoints allow you to manage your repository's\nconfiguration like description.\n"
				},
				{
					"name": "Scim",
					"value": "Scim",
					"description": "SCIM is a provisioning system that lets you manage users within your identity provider (IdP).\nFor more information, see [System for Cross-domain Identity management](https://docs.docker.com/docker-hub/scim/).\n"
				}
			],
			"default": ""
		},
		...authenticationDescription,
		...accessTokensDescription,
		...imagesDescription,
		...auditLogsDescription,
		...orgSettingsDescription,
		...repositoriesDescription,
		...scimDescription
                ],
        };
}
