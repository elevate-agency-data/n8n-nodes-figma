import { 
	ApplicationError,
	INodeType, 
	INodeTypeDescription, 
	IExecuteFunctions, 
	NodeApiError,
	NodeConnectionType,
	NodeOperationError
} from 'n8n-workflow';

export class Figma implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Figma',
		name: 'figma',
		group: ['transform'],
		version: 1,
		description: 'Use the Figma API',
    defaults:{ name: 'Figma' },
		icon: 'file:figma.svg',
		// @ts-ignore - node-class-description-inputs-wrong
		inputs: [{ type: NodeConnectionType.Main }],
		// @ts-ignore - node-class-description-outputs-wrong
		outputs: [{ type: NodeConnectionType.Main }],        
		usableAsTool: true,
		credentials: [{	name: 'figmaOAuth2Api', required: true}],
		requestDefaults:{
			baseURL: 'https://api.figma.com/',
			headers:{ 'Content-Type': 'application/json' }
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Comment', value: 'comments', description: 'Manage Comments' },
					{ name: 'Component and Style', value: 'componentsAndStyles', description: 'Manage Components and Styles' },
					{ name: 'Dev Resource', value: 'devResources', description: 'Manage Dev Resources' },
					{ name: 'Figma File', value: 'figmaFiles', description: 'Manage Figma Files' },
					{ name: 'Library Analytic', value: 'libraryAnalytics', description: 'Manage Library Analytics' },
					{ name: 'Project', value: 'projects', description: 'Manage Projects' },
					{ name: 'User', value: 'users', description: 'Manage Users' },
					{ name: 'Variable', value: 'variables', description: 'Manage Variables' },
					{ name: 'Version History', value: 'versionsHistory', description: 'Manage Versions History' },
					{ name: 'Webhook V2', value: 'webhooksV2', description: 'Manage Webhooks V2' }
			  ],
				default: 'comments',
				required: true,
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['comments'] } },
				options: [					
					{ name: 'Add Comment', value: 'commentsAddPost', action:'Adds a comment', description: 'Posts a new comment on the file' },
					{ name: 'Add Comment Reactions', value: 'commentsReactionsAddPost', action:'Adds comment reactions', description: 'Posts a new comment reaction on a file comment' },
					{ name: 'Delete Comment', value: 'commentsDelete', action:'Deletes a comment', description: 'Deletes a specific comment (only the person who made the comment is allowed to delete it)' },
					{ name: 'Delete Comment Reaction', value: 'commentsReactionsDelete', action:'Deletes a comment reaction', description: 'Deletes a specific comment reaction (only the person who made the comment reaction is allowed to delete it)' },
					{ name: 'List Comments', value: 'commentsList', action:'Lists comments', description: 'Lists comments left on the file' },
					{ name: 'List Comments Reactions', value: 'commentsReactionsList', action:'Lists comment reactions', description: 'Lists reactions left on the comment' }
				],
				default: 'commentsAddPost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['componentsAndStyles'] } },
				options: [					
					{ name: 'Get Component', value: 'componentsAndStylesComponentsGet', action:'Gets a component', description: 'Gets metadata on a component by key' },
					{ name: 'Get Component Set', value: 'componentsAndStylesComponentSetGet', action:'Gets a component set', description: 'Gets metadata on a component set by key' },
					{ name: 'Get Style', value: 'componentsAndStylesGet', action:'Gets a style', description: 'Gets metadata on a style by key' },
					{ name: 'List File Component Sets', value: 'componentsAndStylesFileComponentSetsList', action:'Lists file component sets', description: 'Lists published component sets within a file library' },
					{ name: 'List File Components', value: 'componentsAndStylesFileComponentsList', action:'Lists file components', description: 'Lists published components within a file library' },
					{ name: 'List File Styles', value: 'componentsAndStylesFileStylesList', action:'Lists file styles', description: 'Lists published styles within a file library' },
					{ name: 'List Team Component Sets', value: 'componentsAndStylesTeamComponentSetsList', action:'Lists team components sets', description: 'Lists published component sets within a team library' },
					{ name: 'List Team Components', value: 'componentsAndStylesTeamComponentsList', action:'Lists team components', description: 'Lists published components within a team library' },
					{ name: 'List Team Styles', value: 'componentsAndStylesTeamStylesList', action:'Lists team styles', description: 'Lists published styles within a team library' }
				],
				default: 'componentsAndStylesComponentsGet',
			},	
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['devResources'] } },
				options: [					
					{ name: 'Create Dev Resources', value: 'devResourcesCreatePost', action:'Creates dev resources', description: 'Creates dev resources across multiple files' },
					{ name: 'Delete Dev Resources', value: 'devResourcesDelete', action:'Deletes dev resources', description: 'Deletes a dev resources from a file' },
					{ name: 'Get Dev Resources', value: 'devResourcesGet', action:'Gets dev resources', description: 'Gets dev resources in a file' },
					{ name: 'Update Dev Resources', value: 'devResourcesPut', action:'Updates dev resources', description: 'Updates dev resources across multiple files' }
				],
				default: 'devResourcesCreatePost',
			},	
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['figmaFiles'] } },
				options: [					
					{ name: 'Get File', value: 'figmaFilesGet', action:'Gets a file', description: 'Returns the document' },
					{ name: 'Get File Metadata', value: 'figmaFilesMetadataGet', action:'Gets the file metadata', description: 'Returns the metadata for a file' },
					{ name: 'Get File Nodes', value: 'figmaFilesNodesGet', action:'Gets file nodes', description: 'Returns the nodes' },
					{ name: 'Get Image', value: 'figmaFilesImageGet', action:'Gets an image', description: 'Renders images from a file' },
					{ name: 'Get Image Fills', value: 'figmaFilesImageFillsGet', action:'Gets image fills', description: 'Returns download links for all images present in image fills in a document' }
				],
				default: 'figmaFilesGet',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['libraryAnalytics'] } },
				options: [					
					{ name: 'List Component Actions', value: 'libraryAnalyticsComponentActionsList', action:'Lists component actions', description: 'Lists historical time series data regarding how a design system library is used' },
					{ name: 'List Component Usages', value: 'libraryAnalyticsComponentUsagesList', action:'Lists component usages', description: 'Lists data on how components are used across different files and teams' },
					{ name: 'List Styles Actions', value: 'libraryAnalyticsStylesActionsList', action:'Lists styles actions', description: 'Lists historical time series data regarding how design system styles were used' },
					{ name: 'List Styles Usages', value: 'libraryAnalyticsStylesUsagesList', action:'Lists styles usages', description: 'Lists data on how styles are used across different files and teams' },
					{ name: 'List Variables Actions', value: 'libraryAnalyticsVariablesActionsList', action:'Lists variables actions', description: 'Lists historical time series data regarding how variables within a design system were used' },
					{ name: 'List Variables Usages', value: 'libraryAnalyticsVariablesUsagesList', action:'Lists variables usages', description: 'Lists data on how variables are used across different files and teams' }
				],
				default: 'libraryAnalyticsComponentActionsList',
			},		
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['projects'] } },
				options: [					
					{ name: 'List Team Projects', value: 'projectsTeamList', action:'Lists team projects', description: 'Lists the projects within the specified team' },
					{ name: 'List Project Files', value: 'projectsFilesList', action:'Lists project files', description: 'Lists the files in a given project' }
				],
				default: 'projectsTeamList',
			},	
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['users'] } },
				options: [					
					{ name: 'Get Me', value: 'usersGetMe', action:'Gets me', description: 'Gets user information' }
				],
				default: 'usersGetMe',
			},	
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['variables'] } },
				options: [					
					{ name: 'Create or Update or Delete Variable', value: 'variablesPost', action:'Creates or updates or deletes variable', description: 'Creates or updates or deletes variables and variable collections' },
					{ name: 'List Local Variables', value: 'variablesLocalList', action:'Lists local variables', description: 'Lists local variables created in the file and remote variables used in the file' },
					{ name: 'List Published Variables', value: 'variablesPublishedList', action:'Lists published variables', description: 'Lists the variables that are published from the given file' }
				],
				default: 'variablesPost',
			},	
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['versionsHistory'] } },
				options: [					
					{ name: 'Get File Versions', value: 'versionsHistoryFileGet', action:'Gets file versions', description: 'Fetches the version history of a file' }
				],
				default: 'versionsHistoryFileGet',
			},	
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['webhooksV2'] } },
				options: [					
					{ name: 'Create Webhook', value: 'webhooksV2CreatePost', action:'Creates a webhook', description: 'Creates a new webhook which will call the specified endpoint when the event triggers' },
					{ name: 'Delete Webhook', value: 'webhooksV2Delete', action:'Deletes a webhook', description: 'Deletes the specified webhook' },
					{ name: 'Get Webhook', value: 'webhooksV2Get', action:'Gets a webhook', description: 'Returns the webhook v2 corresponding to the ID provided, if it exist' },
					{ name: 'List Webhook Requests', value: 'webhooksV2RequestsList', action:'Lists webhook requests', description: 'Returns all webhook requests sent within the last week' },
					{ name: 'List Webhooks', value: 'webhooksV2List', action:'Lists webhooks', description: 'Lists webhooks corresponding to the context or plan provided, if they exist' },
					{ name: 'Update Webhook', value: 'webhooksV2Put', action:'Updates a webhook', description: 'Updates the webhook with the specified properties' }
				],
				default: 'webhooksV2CreatePost',
			},		  
			{
				displayName: 'Key',
				name: 'key',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['commentsAddPost', 'commentsDelete', 'commentsList', 'commentsReactionsAddPost', 'commentsReactionsDelete', 'commentsReactionsList', 'componentsAndStylesComponentsGet', 'componentsAndStylesComponentSetGet', 'componentsAndStylesGet', 'figmaFilesGet', 'figmaFilesMetadataGet', 'figmaFilesNodesGet', 'figmaFilesImageGet', 'figmaFilesImageFillsGet', 'variablesPost', 'variablesLocalList', 'variablesPublishedList', 'versionsHistoryFileGet'] } }
			},		 
			{
				displayName: 'Comment ID',
				name: 'commentId',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['commentsDelete', 'commentsReactionsAddPost', 'commentsReactionsDelete', 'commentsReactionsList'] } }
			},		 
			{
				displayName: 'File Key',
				name: 'fileKey',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['componentsAndStylesFileComponentsList', 'componentsAndStylesFileComponentSetsList', 'componentsAndStylesFileStylesList', 'devResourcesDelete', 'devResourcesGet'] } }
			},		 
			{
				displayName: 'Dev Resource ID',
				name: 'devResourceId',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['devResourcesDelete'] } }
			},		 
			{
				displayName: 'Library File Key',
				name: 'libraryFileKey',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['libraryAnalyticsComponentActionsList', 'libraryAnalyticsComponentUsagesList', 'libraryAnalyticsStylesActionsList', 'libraryAnalyticsStylesUsagesList', 'libraryAnalyticsVariablesActionsList', 'libraryAnalyticsVariablesUsagesList'] } }
			},	  
			{
				displayName: 'Project ID',
				name: 'projectId',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['projectsFilesList'] } }
			},	 	  
			{
				displayName: 'Team ID',
				name: 'teamId',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['componentsAndStylesTeamComponentsList', 'componentsAndStylesTeamComponentSetsList', 'componentsAndStylesTeamStylesList', 'projectsTeamList'] } }
			},	  	  
			{
				displayName: 'Webhook ID',
				name: 'webhookId',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['webhooksV2Delete', 'webhooksV2Get', 'webhooksV2RequestsList', 'webhooksV2Put'] } }
			},	 
      {
        displayName: 'Query Parameters',
        name: 'queryParameters',
        type: 'collection',
        placeholder: 'Add Parameter',
        default:{},
        options:[				
          { displayName: 'After', name: 'after', description: 'Cursor indicating which ID after which to start retrieving components for', type: 'number', default: '' },	
          { displayName: 'As Markdown', name: 'as_md', description: 'Whether enabled, it will return comments as their markdown equivalents when applicable', type: 'boolean', default: false },
          { displayName: 'Before', name: 'before', description: 'Cursor indicating which ID before which to start retrieving components for', type: 'number', default: '' },	
          { displayName: 'Branch Data', name: 'branch_data', description: 'Whether the requested file is found, returns its branch metadata', type: 'boolean', default: false },
          { displayName: 'Context', name: 'context', description: 'Context to create the resource on', type: 'string', default: '' },
          { displayName: 'Context ID', name: 'context_id', description: 'The ID of the context that you want to get attached webhooks for', type: 'string', default: '' },
          { displayName: 'Cursor', name: 'cursor', description: 'Cursor for pagination, retrieved from the response of the previous call', type: 'string', default: '' },
          { displayName: 'Depth', name: 'depth', description: 'Positive integer representing how deep into the document tree to traverse', type: 'number', default: '' },
          { displayName: 'Emoji', name: 'emoji', description: 'The emoji type of reaction as shortcode', type: 'string', default: '' },
          { displayName: 'End Date', name: 'end_date', description: 'Filters the response to include time series data that that occurs before the end date (inclusive)', type: 'string', default: '' },
          { displayName: 'End Time', name: 'end_time', description: 'Unix timestamp of the most recent event to include', type: 'number', default: '' },
          { displayName: 'Events', name: 'events', description: 'Event type(s) to include in the response (can have multiple values separated by comma)', type: 'string', default: '' },
          { displayName: 'File TTL in Seconds', name: 'file_ttl_in_seconds', description: 'How long the downloadable links should be valid for', type: 'string', default: '' },
          { displayName: 'Geometry', name: 'geometry', description: 'Set to paths to export vector data', type: 'string', default: '' },
          { displayName: 'Group By', name: 'group_by', description: 'Controls how action data is organized in the response', type: 'string', default: '' },
          { displayName: 'IDs', name: 'ids', description: 'Comma-separated list of nodes that you care about in the document', type: 'string', default: '' },
          { displayName: 'Limit', name: 'limit', description: 'Max number of results to return', type: 'number',  typeOptions: { minValue: 1 },	default: 50 },
					{ displayName: 'Order', name: 'order', description: 'Event order by timestamp (this param can be either asc or desc)', type: 'options',
            options: [
              {
                name: 'Ascending',
                value: 'asc'
              },
              {
                name: 'Descending',
                value: 'desc'
              },
            ],
            default: 'asc'
          },
          { displayName: 'Page Size', name: 'page_size', description: 'Number of items in a paged list of results', type: 'number', default: 30 },
          { displayName: 'Plan API ID', name: 'plan_api_id', description: 'The ID of your plan', type: 'string', default: '' },
          { displayName: 'Plugin Data', name: 'plugin_data', description: 'A comma-separated list of plugin IDs and/or the string shared', type: 'string', default: '' },
          { displayName: 'Start Date', name: 'start_date', description: 'Filters the response to include time series data that occurs after the start date (inclusive)', type: 'string', default: '' },
          { displayName: 'Start Time', name: 'start_time', description: 'Unix timestamp of the least recent event to include', type: 'number', default: '' },
          { displayName: 'Version', name: 'version', description: 'A specific version ID to get (omitting this will get the current version of the file)', type: 'string', default: '' }
        ]
      },   
      {
        displayName: 'Request Body',
        name: 'requestBody',
        type: 'json',
	      default: '{}',
        displayOptions:{ show:{ operation:['commentsAddPost', 'commentsReactionsAddPost', 'devResourcesCreatePost', 'devResourcesPut', 'variablesPost', 'webhooksV2CreatePost', 'webhooksV2Put'] } }
      }
		]
	};

	async execute(this: IExecuteFunctions) {
		const items = this.getInputData();
		const returnData = [];
		const { oauthTokenData } = await this.getCredentials<{
			oauthTokenData: { access_token: string };
		}>('figmaOAuth2Api');
    if (!oauthTokenData) { throw new ApplicationError('Missing Figma API Credentials'); }
		
		const accesToken = oauthTokenData.access_token as string;
		
		// Traitement des opérations
		for (let i = 0; i < items.length; i++) {
			try {		
       	const operation = this.getNodeParameter('operation', i, '') as string;
        const resource = this.getNodeParameter('resource', i, '') as string;	
        const key = this.getNodeParameter('key', i, '') as string;
        const commentId = this.getNodeParameter('commentId', i, '') as string;
        const fileKey = this.getNodeParameter('fileKey', i, '') as string;
				const devResourceId = this.getNodeParameter('devResourceId', i, '') as string;
				const libraryFileKey = this.getNodeParameter('libraryFileKey', i, '') as string;
        const projectId = this.getNodeParameter('projectId', i, '') as string;
        const teamId = this.getNodeParameter('teamId', i, '') as string;
				const webhookId = this.getNodeParameter('webhookId', i, '') as string;
        const queryParameters = this.getNodeParameter('queryParameters', i, '') as Record<string, any>;					
        const requestBody = this.getNodeParameter('requestBody', i, '') as string; 			

        let url = `https://api.figma.com`;

				const queryParams = new URLSearchParams();
        Object.entries(queryParameters).forEach(([key, value]) => {
          if (value) queryParams.append(key, String(value));
        });

        const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';

				switch (resource) {
					case 'comments':
						switch (operation) {
							case 'commentsAddPost':
							case 'commentsList':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/files/${key}/comments${queryString}`;
								break;
							case 'commentsDelete':
								if (!key) { throw new ApplicationError('Key is required'); }
								if (!commentId) { throw new ApplicationError('Comment ID is required'); }
								url += `/v1/files/${key}/comments/${commentId}${queryString}`;
								break;
							case 'commentsReactionsAddPost':
							case 'commentsReactionsDelete':
							case 'commentsReactionsList':
								if (!key) { throw new ApplicationError('Key is required'); }
								if (!commentId) { throw new ApplicationError('Comment ID is required'); }
								url += `/v1/files/${key}/comments/${commentId}/reactions${queryString}`;
								break;
						}
						break;
					case 'componentsAndStyles':
						switch (operation) {
							case 'componentsAndStylesComponentsGet':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/components/${key}${queryString}`;
								break;
							case 'componentsAndStylesComponentSetGet':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/component_sets/${key}${queryString}`;
								break;
							case 'componentsAndStylesGet':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/styles/${key}${queryString}`;
								break;
							case 'componentsAndStylesFileComponentsList':
								if (!fileKey) { throw new ApplicationError('File Key is required'); }
								url += `/v1/files/${fileKey}/components${queryString}`;
								break;
							case 'componentsAndStylesFileComponentSetsList':
								if (!fileKey) { throw new ApplicationError('File Key is required'); }
								url += `/v1/files/${fileKey}/component_sets${queryString}`;
								break;
							case 'componentsAndStylesFileStylesList':
								if (!fileKey) { throw new ApplicationError('File Key is required'); }
								url += `/v1/files/${fileKey}/styles${queryString}`;
								break;
							case 'componentsAndStylesTeamComponentsList':
								if (!teamId) { throw new ApplicationError('Team ID is required'); }
								url += `/v1/teams/${teamId}/components${queryString}`;
								break;
							case 'componentsAndStylesTeamComponentSetsList':
								if (!teamId) { throw new ApplicationError('Team ID is required'); }
								url += `/v1/teams/${teamId}/component_sets${queryString}`;
								break;
							case 'componentsAndStylesTeamStylesList':
								if (!teamId) { throw new ApplicationError('Team ID is required'); }
								url += `/v1/teams/${teamId}/styles${queryString}`;
								break;
						}
						break;
					case 'devResources':
						switch (operation) {
							case 'devResourcesCreatePost':
							case 'devResourcesPut':
								url += `/v1/dev_resources${queryString}`;
								break;
							case 'devResourcesDelete':
								if (!fileKey) { throw new ApplicationError('File Key is required'); }
								if (!devResourceId) { throw new ApplicationError('Dev Resource ID is required'); }
								url += `/v1/files/${fileKey}/dev_resources/${devResourceId}${queryString}`;
								break;
							case 'devResourcesGet':
								if (!fileKey) { throw new ApplicationError('File Key is required'); }
								url += `/v1/files/${fileKey}/dev_resources${queryString}`;
								break;
						}
						break;
          case 'figmaFiles':
						switch (operation) {
							case 'figmaFilesGet':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/files/${key}${queryString}`;
								break;
							case 'figmaFilesMetadataGet':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/files/${key}/meta${queryString}`;
								break;
							case 'figmaFilesNodesGet':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/files/${key}/nodes${queryString}`;
								break;
							case 'figmaFilesImageGet':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/images/${key}${queryString}`;
								break;
							case 'figmaFilesImageFillsGet':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/files/${key}/images${queryString}`;
								break;
						}
						break;
					case 'libraryAnalytics':
						switch (operation) {
							case 'libraryAnalyticsComponentActionsList':
								if (!libraryFileKey) { throw new ApplicationError('Library File Key is required'); }
								url += `/v1/analytics/libraries/${libraryFileKey}/component/actions${queryString}`;
								break;
							case 'libraryAnalyticsComponentUsagesList':
								if (!libraryFileKey) { throw new ApplicationError('Library File Key is required'); }
								url += `/v1/analytics/libraries/${libraryFileKey}/component/usages${queryString}`;
								break;
							case 'libraryAnalyticsStylesActionsList':
								if (!libraryFileKey) { throw new ApplicationError('Library File Key is required'); }
								url += `/v1/analytics/libraries/${libraryFileKey}/style/actions${queryString}`;
								break;
							case 'libraryAnalyticsStylesUsagesList':
								if (!libraryFileKey) { throw new ApplicationError('Library File Key is required'); }
								url += `/v1/analytics/libraries/${libraryFileKey}/style/usages${queryString}`;
								break;
							case 'libraryAnalyticsVariablesActionsList':
								if (!libraryFileKey) { throw new ApplicationError('Library File Key is required'); }
								url += `/v1/analytics/libraries/${libraryFileKey}/variable/actions${queryString}`;
								break;
							case 'libraryAnalyticsVariablesUsagesList':
								if (!libraryFileKey) { throw new ApplicationError('Library File Key is required'); }
								url += `/v1/analytics/libraries/${libraryFileKey}/variable/usages${queryString}`;
								break;
						}
						break;
					case 'projects':
						switch (operation) {
							case 'projectsFilesList':
								if (!projectId) { throw new ApplicationError('Project ID is required'); }
								url += `/v1/projects/${projectId}/files${queryString}`;
								break;
							case 'projectsTeamList':
								if (!teamId) { throw new ApplicationError('Team ID is required'); }
								url += `/v1/teams/${teamId}/projects${queryString}`;
								break;
						}
						break;
					case 'users':
						switch (operation) {
							case 'usersGetMe':
								url += `/v1/me${queryString}`;
								break;
						}
						break;
					case 'variables':
						switch (operation) {
							case 'variablesLocalList':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/files/${key}/variables/local${queryString}`;
								break;
							case 'variablesPost':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/files/${key}/variables${queryString}`;
								break;
							case 'variablesPublishedList':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/files/${key}/variables/published${queryString}`;
								break;
						}
						break;
					case 'versionsHistory':
						switch (operation) {
							case 'versionsHistoryFileGet':
								if (!key) { throw new ApplicationError('Key is required'); }
								url += `/v1/files/${key}/versions${queryString}`;
								break;
						}
						break;
					case 'webhooksV2':
						switch (operation) {
							case 'webhooksV2CreatePost':
							case 'webhooksV2List':
								url += `/v2/webhooks${queryString}`;
								break;
							case 'webhooksV2Delete':
							case 'webhooksV2Get':
							case 'webhooksV2Put':
								if (!webhookId) { throw new ApplicationError('Webhook ID is required'); }
								url += `/v2/webhooks/${webhookId}${queryString}`;
								break;
							case 'webhooksV2RequestsList':
								if (!webhookId) { throw new ApplicationError('Webhook ID is required'); }
								url += `/v2/webhooks/${webhookId}/requests${queryString}`;
								break;
						}
						break;
          default:
          throw new NodeOperationError(this.getNode(),`Unknown resource:${resource}`);
				}			

				const httpMethod: 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT' =  operation.endsWith('Delete') ? 'DELETE' :
                                                                         operation.endsWith('Patch') ? 'PATCH' :
																																				 operation.endsWith('Put') ? 'PUT' :
																																				 operation.endsWith('Post') ? 'POST' : 'GET';

				let body;

				if (!operation.includes('Delete') && ['DELETE', 'PATCH', 'POST', 'PUT'].includes(httpMethod)) {
          body = JSON.parse(requestBody);
        }

				const requestConf = {
          method: httpMethod,
          url,
          headers : { 'X-Figma-Token': `${accesToken}` },
          ...(body ? { body } : {}),
        };

        console.log('url : ' + url);
        console.log('requestConf : ' + JSON.stringify(requestConf));

				const responseData = await this.helpers.requestOAuth2.call(this, 'figmaOAuth2Api', requestConf);

        console.log('responseData : ' + responseData);

				if (typeof responseData === 'string') {
          const trimmed = responseData.trim();
          if (trimmed !== '') {
            try {
              returnData.push({ json: JSON.parse(trimmed) });
            } catch (e) {
              returnData.push({ text: trimmed });
            }
          } else {
            returnData.push({ 'Status Code': '204 No Content' });
          }
        } else if (responseData) {
          returnData.push(responseData);
        } else {
          returnData.push({ 'Status Code': '204 No Content' });
        }

			} catch (error) {
        throw new NodeApiError(this.getNode(), {
          message: `Error calling Figma API: ${error.message}`,
          description: error.stack || 'No stack trace available'
        });
      }
    }
    return [this.helpers.returnJsonArray(returnData)];
  }
}