Java.perform(function () {
    var object = Java.use("com.mobilesec.lab.RootDetector");
    object.isDeviceRooted.implementation = function () {
        console.log("[*] isDeviceRooted got called!");
	return false;
    };
});