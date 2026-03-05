{
    "data": {
        "statusCode": 400,
        "success": false,
        "message": "Invalid email",
        "data": []
    },
    "status": 400,
    "statusText": "Bad Request",
    "headers": {
        "content-length": "70",
        "content-type": "application/json; charset=utf-8"
    },
    "config": {
        "transitional": {
            "silentJSONParsing": true,
            "forcedJSONParsing": true,
            "clarifyTimeoutError": false,
            "legacyInterceptorReqResOrdering": true
        },
        "adapter": [
            "xhr",
            "http",
            "fetch"
        ],
        "transformRequest": [
            null
        ],
        "transformResponse": [
            null
        ],
        "timeout": 0,
        "xsrfCookieName": "XSRF-TOKEN",
        "xsrfHeaderName": "X-XSRF-TOKEN",
        "maxContentLength": -1,
        "maxBodyLength": -1,
        "env": {},
        "headers": {
            "Accept": "application/json, text/plain, */*",
            "Content-Type": "application/json"
        },
        "method": "post",
        "url": "http://localhost:3143/auth/login",
        "data": "{\"email\":\"sai#@mail\",\"password\":\"asdf\"}",
        "allowAbsoluteUrls": true
    },
    "request": {}
}