
(function () {
    "use strict";

    var _0x = function (s) {
        return atob(s);
    };

    var CFG = {
        brand: _0x("TUlOSVRPVE8="),
        original: _0x("bWluaW5hbWkuc2l0ZQ=="),
        version: "2.0.0",

        // Ganti dengan URL endpoint tracking milik Anda
        endpoint: "https://YOUR-TRACKING-ENDPOINT/collect"
    };

    var GUARD = "__MINITOTO_PROTECTION_V2__";

    if (window[GUARD]) return;
    window[GUARD] = true;

    function cleanHost(host) {
        return (host || "")
            .toLowerCase()
            .replace(/^www\./, "");
    }

    var currentHost = cleanHost(location.hostname);
    var officialHost = cleanHost(CFG.original);

    var isOfficial =
        currentHost === officialHost ||
        currentHost.endsWith("." + officialHost);

    var report = {
        brand: CFG.brand,
        domain: currentHost,
        original: officialHost,
        page: location.href,
        path: location.pathname,
        referrer: document.referrer || "",
        status: isOfficial ? "original" : "external",
        version: CFG.version,
        timestamp: new Date().toISOString()
    };

    // Data tersedia untuk pemeriksaan lokal
    window.__MINITOTO_REPORT__ = report;

    // Kirim laporan jika endpoint sudah dikonfigurasi
    if (
        CFG.endpoint &&
        !CFG.endpoint.includes("YOUR-TRACKING-ENDPOINT")
    ) {
        try {
            fetch(CFG.endpoint, {
                method: "POST",
                mode: "cors",
                credentials: "omit",
                keepalive: true,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(report)
            }).catch(function () {});
        } catch (error) {}
    }

})();
