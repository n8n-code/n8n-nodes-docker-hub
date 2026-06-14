import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DockerHubApi implements ICredentialType {
        name = 'N8nDevDockerHubApi';

        displayName = 'Docker Hub API';

        icon: Icon = { light: 'file:../nodes/DockerHub/docker-hub.png', dark: 'file:../nodes/DockerHub/docker-hub.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://hub.docker.com/',
                        required: true,
                        placeholder: 'https://hub.docker.com/',
                        description: 'The base URL of your Docker Hub API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
