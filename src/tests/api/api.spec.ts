import { test, expect } from '@playwright/test';
import { APIClient } from '../../utils/APIClient';

test.describe('VWO REST API Tests', () => {
    let apiClient: APIClient;

    test.beforeAll(async () => {
        apiClient = new APIClient(
            process.env.VWO_API_BASE_URL || 'https://app.vwo.com/api/v2',
            process.env.VWO_API_TOKEN!
        );
        await apiClient.init();
    });

    test('GET /campaigns - Should fetch all campaigns', async () => {
        const response = await apiClient.get('/campaigns');
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(Array.isArray(body.data)).toBeTruthy();
    });

    test('POST /campaigns - Create a new campaign via API', async () => {
        const campaignData = {
            name: 'API Test Campaign',
            type: 'AB',
            urls: ['https://vwo.com']
        };

        const response = await apiClient.post('/campaigns', campaignData);
        expect(response.status()).toBe(201);

        const body = await response.json();
        expect(body.data.name).toBe(campaignData.name);

        // Teardown: Delete the created campaign
        const campaignId = body.data.id;
        await apiClient.delete(`/campaigns/${campaignId}`);
    });
});
