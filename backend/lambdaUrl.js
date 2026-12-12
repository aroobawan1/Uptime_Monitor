async function lambdaUrl(url) {
    console.log("Url being sent to lambda is:", url)
    const awsUrl =
        "https://tx05mlxqac.execute-api.us-west-1.amazonaws.com/check";

    try {
        const response = await fetch(awsUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                url: url
            })
        });

        const result = await response.json();
        console.log("Lambda response:", result);

        return result;

    } catch (error) {
        console.error("Lambda error:", error);
        return {
            success: false,
            message: "Post request made for lambda failed",
            error: error.message
        };
    }
}

module.exports = { lambdaUrl };