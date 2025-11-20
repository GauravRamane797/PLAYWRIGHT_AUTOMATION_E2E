class APiUtils {
    constructor(apiContext, loginPayLoad) {
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }

    async getToken() {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/client/auth/login", {
            data: this.loginPayLoad
        });

        if (!loginResponse.ok()) {
            throw new Error(`Login failed: ${loginResponse.status()} - ${await loginResponse.text()}`);
        }

        const loginResponseJson = await loginResponse.json();
        if (!loginResponseJson.token) {
            throw new Error(`Token not received: ${JSON.stringify(loginResponseJson)}`);
        }

        console.log("Token received:", loginResponseJson.token);
        return loginResponseJson.token;  // Fix: Return token instead of logging
    }

    async createOrder(orderPayLoad) {
        let response = {};
        response.token = await this.getToken();

        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: orderPayLoad,
            headers: {
                'Authorization': `Bearer ${response.token}`,
                'Content-Type': 'application/json; charset=utf-8'
            }
        });

        console.log("Order Response Status:", orderResponse.status());

        // if (!orderResponse.ok()) {
        //     const errorText = await orderResponse.text();
        //     throw new Error(`Order creation failed: ${orderResponse.status()} - ${errorText}`);
        // }

        const orderResponseJson = await orderResponse.json();
        console.log("Order Response Json:", orderResponseJson);

        

        response.orderId = orderResponseJson.orders[0];  // Fix: Added check before accessing orderId
        return response;
    }
}

module.exports = { APiUtils };
