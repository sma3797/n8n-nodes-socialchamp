import { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class SocialChamp implements INodeType {
	description: INodeTypeDescription = {
		// Basic node details will go here

		displayName: 'SocialChamp',
		name: 'SocialChamp',
		icon: 'file:socialchamp.svg',
		group: ['transform'],
		version: 1,
		subtitle: 'SocialChamp',
		description: 'Social Media Scheduler Tool',
		defaults: {
			name: 'SocialChamp',
		},
		inputs: ['main'],
		outputs: ['main'],
		// credentials: [
		// 	{
		// 		name: 'SocialChampApi',
		// 		required: true,
		// 	},
		// ],
		requestDefaults: {
			baseURL: 'https://publish-stage.socialchamp.io',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			// Resources and operations will go here
			{
				displayName: 'Creds',
				name: 'creds',
				type: 'string',
				// noDataExpression: true,
				placeholder: 'Enter your SocialChamp API key',
				options: [
					{
						name: 'SocialChamp API Key',
						value: 'socialchampApiKey',
					},
					{
						name: 'SocialChamp API Secret',
						value: 'socialchampApiSecret',
					},
				],
				default: 'socialchampApiKey',
			},
			// Operations will go here
		],
	};
}
