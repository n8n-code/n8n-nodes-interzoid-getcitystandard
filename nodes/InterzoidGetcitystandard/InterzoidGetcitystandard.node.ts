import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { cityDataStandardizationDescription } from './resources/city-data-standardization';

export class InterzoidGetcitystandard implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Interzoid Getcitystandard',
                name: 'N8nDevInterzoidGetcitystandard',
                icon: { light: 'file:./interzoid-getcitystandard.png', dark: 'file:./interzoid-getcitystandard.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Standardizes US/international city names for queries, analytics, and data merging.',
                defaults: { name: 'Interzoid Getcitystandard' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevInterzoidGetcitystandardApi',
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
					"name": "City Data Standardization",
					"value": "City Data Standardization",
					"description": ""
				}
			],
			"default": ""
		},
		...cityDataStandardizationDescription
                ],
        };
}
