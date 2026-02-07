import { request, APIRequestContext } from '@playwright/test';

export class APIClient {
    private requestContext: APIRequestContext;
    private baseUrl: string;
    private apiToken: string;

    constructor(baseUrl: string, apiToken: string) {
        this.baseUrl = baseUrl;
        this.apiToken = apiToken;
    }

    async init() {
        this.requestContext = await request.newContext({
            baseURL: this.baseUrl,
            extraHTTPHeaders: {
                'Authorization': `Token ${this.apiToken}`,
                'Content-Type': 'application/json'
            }
        });
    }

    async get(endpoint: string) {
        return await this.requestContext.get(endpoint);
    }

    async post(endpoint: string, data: any) {
        return await this.requestContext.post(endpoint, { data });
    }

    async delete(endpoint: string) {
        return await this.requestContext.delete(endpoint);
    }
}
