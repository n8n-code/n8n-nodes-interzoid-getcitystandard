import type { INodeProperties } from 'n8n-workflow';

export const cityDataStandardizationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"City Data Standardization"
					]
				}
			},
			"options": [
				{
					"name": "Getcitystandard",
					"value": "Getcitystandard",
					"action": "Gets a city name standard for US and international cities",
					"description": "Gets a pre-selected city name standard for US and international cities for various permutations of a given city name.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/getcitystandard"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /getcitystandard",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"City Data Standardization"
					],
					"operation": [
						"Getcitystandard"
					]
				}
			}
		},
		{
			"displayName": "License",
			"name": "license",
			"required": true,
			"description": "Your Interzoid license API key. Register at www.interzoid.com/register",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "license",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"City Data Standardization"
					],
					"operation": [
						"Getcitystandard"
					]
				}
			}
		},
		{
			"displayName": "City",
			"name": "city",
			"required": true,
			"description": "City name from which to retrieve the standardized version",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "city",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"City Data Standardization"
					],
					"operation": [
						"Getcitystandard"
					]
				}
			}
		},
];
