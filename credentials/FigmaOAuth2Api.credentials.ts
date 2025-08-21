import { 
	ICredentialType,
	INodeProperties,
	Icon
} from 'n8n-workflow';

export class FigmaOAuth2Api implements ICredentialType {
	name = 'figmaOAuth2Api';
	extends = ['oAuth2Api'];
	displayName = 'Figma OAuth2 API';
	documentationUrl = 'https://www.figma.com/developers/api';
  icon: Icon = 'file:icons/figma.svg';
	properties: INodeProperties[] = [
		{
			displayName: 'Grant Type',
			name: 'grantType',
			type: 'hidden',
			default: 'authorizationCode',
		},
		{
			displayName: 'Authorization URL',
			name: 'authUrl',
			type: 'hidden',
			default: 'https://www.figma.com/oauth',
		},
		{
			displayName: 'Access Token URL',
			name: 'accessTokenUrl',
			type: 'hidden',
			default: 'https://api.figma.com/v1/oauth/token',
		},
		{
			displayName: 'Client ID',
			name: 'clientId',
			type: 'string',
			typeOptions: {
				password: true
			},
			default: '',
			required: true,
			description: 'The OAuth client ID generated from the Figma console'
		},
		{
			displayName: 'Client Secret',
			name: 'clientSecret',
			type: 'string',
			typeOptions: {
				password: true
			},
			default: '',
			required: true,
			description: 'The OAuth client secret generated from the Figma console.'
		},
		{
			displayName: 'Scope',
			name: 'scope',
			type: 'hidden',
			default: 'current_user:read,file_comments:read,file_comments:write,file_content:read,file_dev_resources:read,file_dev_resources:write,file_metadata:read,file_variables:read,file_variables:write,file_versions:read,library_analytics:read,library_assets:read,library_content:read,projects:read,team_library_content:read,webhooks:read,webhooks:write',
			description: 'Specify a scope to get a token that can query API'
		},
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: ''
		},
		{
			displayName: 'Authentication',
			name: 'authentication',
			type: 'hidden',
			default: 'header',
		}
	];
}
