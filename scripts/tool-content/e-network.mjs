export default {
  'internet-speed-test': {
    intro:
      'Internet Speed Test measures three things from inside your browser tab: latency to Cloudflare’s speed endpoints, download throughput while streaming a large file, and upload throughput from a 2 MB random payload posted back to Cloudflare. It is a real measurement rather than a simulation — the download is read with the browser’s streaming reader so the counter moves as bytes arrive, and the download is stopped after eight seconds so the test stays quick. The numbers are reported in Mbps and are honest about their ceiling: a browser test is affected by JavaScript, the device CPU, Wi-Fi, the CDN edge and anything else sharing the connection, so on very fast lines (above roughly 500 Mbps) the result often reads lower than a dedicated speed-test app. In Iran or on networks with restricted or filtered routes, the CDN endpoint may be slow or unreachable even when your line is fine. Treat the result as a practical check of what one tab can pull, not a line-rate certification.',
    bullets: [
      'Latency is the fastest of four small requests to Cloudflare, with the median also shown in the tooltip — it includes the HTTP round trip, not an ICMP ping.',
      'Download streams up to 25 MB from speed.cloudflare.com and stops after 8 seconds; the live Mbps figure is bytes × 8 ÷ seconds ÷ 1,000,000.',
      'Upload posts a filled 2 MB Uint8Array to the Cloudflare speed endpoint and times the request from start to response.',
      'Press Start speed test again at any time — the previous run is cancelled safely and no two runs overlap.',
      'If Cloudflare cannot be reached the status line names the provider and suggests checking the connection or an ad-blocker.',
    ],
    steps: [
      'Close other tabs, downloads and streaming apps so they do not compete for bandwidth.',
      'Press Start speed test; the status line changes to Running while latency, download and upload run in order.',
      'Watch the Download card fill live as the stream is read, then wait for the Upload card to finish.',
      'Read the three cards — Download, Upload in Mbps and Latency in ms — and press the button again for a second reading if the first looks unusual.',
    ],
    example:
      'On a home fibre line an engineer runs the test twice: the first pass shows about 94 Mbps down, 41 Mbps up and 14 ms latency while a video call is active; closing the call and running it again gives 96 Mbps down, 48 Mbps up and 11 ms. The small differences show the measurement is responsive to real conditions. On a cloud VM the same tool might cap at 300 Mbps even though the VM has a 10 Gbps link, because a single JavaScript stream cannot saturate that interface — which is exactly why the page warns about very fast connections.',
    tips: [
      'Use a wired connection or sit close to the router when comparing results; Wi-Fi noise can change the download number by tens of Mbps between runs.',
      'Run the test two or three times and take the best stable figure rather than trusting a single spike.',
      'A high latency reading with fast throughput is normal on satellite or distant CDN routes — latency measures the round trip, not bandwidth.',
      'If the tool reports an error naming Cloudflare, your browser or network may block speed.cloudflare.com; try disabling an ad-blocker or switching networks.',
    ],
    privacy: [
      'The only requests go from your browser to speed.cloudflare.com (Cloudflare’s speed endpoints). ToolkitSmith has no server in the path and never sees your results.',
      'The upload payload is 2 MB of random bytes generated locally — it contains no file, filename, account or personal data.',
      'Cloudflare receives your IP address and request timing as any web request does; check Cloudflare’s privacy policy for how it handles that data.',
    ],
    faqs: [
      ['Does this speed test work offline?', 'No. It needs an internet connection because it fetches a file from and uploads data to speed.cloudflare.com. The page itself loads from cache, but no measurement is possible without the network.'],
      ['Is my data uploaded?', 'Only a 2 MB block of random bytes is posted to Cloudflare’s speed endpoint to measure upload speed. No files, filenames or account data are uploaded, and ToolkitSmith never sees the traffic.'],
      ['Why is my result lower than my plan speed?', 'A single browser tab is limited by JavaScript, your device’s CPU, Wi-Fi, the CDN edge and other traffic. Very fast connections (above ~500 Mbps) are usually under-reported; close other tabs and try a wired connection for a cleaner reading.'],
      ['Is the latency figure the same as ping?', 'No. It is an HTTP request round-trip time from your browser to Cloudflare, including DNS and TLS on the first request. A terminal ICMP ping measures a different protocol and may show a different number.'],
      ['Is the test free and does it store results?', 'Yes, it is free with no account. Results are shown only in your browser and are not saved by ToolkitSmith.'],
    ],
  },

  'ping-test': {
    intro:
      'Ping Test & Jitter sends small HTTP requests from your browser to six public hosts — Cloudflare, GitHub, Example, HTTPBin, ToolkitSmith’s own icon and Google — and records how long each request takes. Each target gets one warm-up request to cover DNS lookup and TLS setup, then five measured samples. Per target you get the average, minimum, maximum, jitter (the mean of the absolute differences between successive samples) and loss (the percentage of samples that failed). The overall summary combines every sample. This is not ICMP ping: browsers cannot send ICMP packets, so the number is an HTTP round-trip time. Different hosts use different CDNs, firewalls and IPv6 routes, so one host may show 20 ms and another 250 ms from the same machine. Use it to compare paths and spot instability, not to match a terminal ping output exactly.',
    bullets: [
      'Six targets are tested in parallel; ToolkitSmith’s own asset is same-origin, so it works even when external hosts are blocked.',
      'Each target performs one warm-up request plus five timed samples (N=5), with a 4-second timeout per request and a cache-busting query string.',
      'Rows show pending, done or error status, and the summary shows overall average, jitter and packet loss.',
      'Requests use no-cors mode for cross-origin hosts, so only whether the request completed is measured — the response body is never read.',
      'Jitter is computed from successive samples per target, so a single slow request shows up as jitter even when the average looks fine.',
    ],
    steps: [
      'Open the page; the test starts automatically and rows show Pending while requests run.',
      'Wait for the status line to read Done — the table fills with average, minimum, maximum, jitter and loss per target.',
      'Press Run ping test to repeat the measurement — the previous run is cancelled safely.',
      'Compare hosts and repeat the test later to see whether a spike is one target or your whole connection.',
    ],
    example:
      'A user comparing a VPN with a direct connection sees Cloudflare at 18 ms average with 1.2 ms jitter on the direct line, and 95 ms average with 14 ms jitter through the VPN, while ToolkitSmith’s local asset stays at 2 ms in both runs. The same host showing both a higher average and higher jitter points at the tunnel rather than a dead CDN edge. If a single target shows 100% loss but the others work, the host is probably blocking the request rather than your internet being down.',
    tips: [
      'A cross-origin host that blocks the request will show 100% loss even though the host is up — the tool can only see that the browser request failed.',
      'Do not compare these numbers with terminal ping: HTTP includes TLS and server response time, and ICMP has a different priority and route.',
      'Run the test with a VPN off and on to compare routes; jitter is often more telling than the average.',
      'If every target errors, check your connection, firewall or content blocker — the ToolkitSmith same-origin target is a quick sanity check.',
    ],
    privacy: [
      'The browser sends plain GET requests to the six listed hosts (Cloudflare, GitHub, Example, HTTPBin, Google) and to this site’s /assets/icon.svg. No ToolkitSmith server sees the measurements.',
      'Those hosts see your IP address and a request as any page load would; query strings are random cache-busters and carry no personal data.',
      'No files or account data are transmitted, and results stay in the page.',
    ],
    faqs: [
      ['Does this ping test work offline?', 'No. It needs an internet connection to send requests to the six hosts. The same-origin ToolkitSmith row can succeed from cache, but the cross-origin targets need the network.'],
      ['Is my data uploaded?', 'No files or account data are uploaded. Your browser sends anonymous GET requests to the target hosts (and looks up this site’s icon); only the request itself carries your IP, as any web request does.'],
      ['Is this the same as ICMP ping?', 'No. Browsers cannot send ICMP packets. This measures HTTP request round-trip time, including DNS and TLS on the first request and server/edge response time on every sample; the network path may differ from a terminal ping.'],
      ['What is packet loss in this test?', 'It is the percentage of the five measured requests per target that failed or timed out. A host that blocks cross-origin requests can show 100% loss while being perfectly online.'],
      ['How is jitter calculated?', 'Jitter is the mean of the absolute differences between successive sample times within a target (and across all samples in the summary). It captures how much the latency varies, not just its average.'],
    ],
  },

  'what-is-my-ip': {
    intro:
      'What Is My IP? asks up to three public services for the address they see when your browser connects, and shows the public IP along with country, city and ISP when the provider supplies them. Cloudflare’s metadata endpoint is tried first, then ipwho.is, then ipify as an IP-only fallback. If a provider fails — blocked, timed out, or returns something unexpected after six seconds — the next one is tried and the failure is listed in a collapsible provider-attempts section rather than hidden. When only ipify answers, the IP is still shown and the location fields stay blank with a note explaining why. The result is the public address those services see: if you are behind a VPN, proxy or carrier-grade NAT, this is the exit address and may not match what your router or device settings show.',
    bullets: [
      'Providers are tried in order — Cloudflare metadata (IP, country, city, ASN organisation, colo), ipwho.is (IP, country, city, ISP), then ipify (IP only).',
      'Each provider gets roughly six seconds before the next one is tried, so a blocked endpoint does not stall the page.',
      'Every attempt, including failures, is listed under Provider attempts for transparency.',
      'The Refresh button re-runs the lookup and cancels any previous attempt cleanly.',
      'All requests go straight from your browser to the provider; ToolkitSmith has no server in the path.',
    ],
    steps: [
      'Open the page and wait for the status line: Running while providers are queried, then Done — answered by the provider that succeeded.',
      'Read the cards: IP address, Country, City and ISP / organisation.',
      'Press Refresh to try again after switching networks or disconnecting a VPN.',
      'Open Provider attempts to see which services answered and why others failed.',
    ],
    example:
      'A user on a home connection opens the page and Cloudflare metadata answers: IP 203.0.113.42, country US, city Los Angeles, organisation “Example ISP”. They turn on a VPN and press Refresh: the IP changes to a different country and the ISP becomes the VPN provider’s ASN, confirming traffic is going through the tunnel. On a restrictive network where Cloudflare metadata is blocked, the status might read answered by ipify, with the IP shown and the location blanks marked — because ipify by design returns only the address.',
    tips: [
      'If the IP changes after enabling a VPN but the location does not match the VPN’s country, check for a WebRTC leak using the WebRTC Leak Test.',
      'Mobile data and some office networks use carrier-grade NAT, so many users share one public IP — this is normal.',
      'ipwho.is may apply rate limits to shared IPs; if it fails, refresh or rely on Cloudflare’s answer.',
      'A public IP alone does not identify a person; it is shared across a network and periodically reassigned.',
    ],
    privacy: [
      'Your browser contacts speed.cloudflare.com, ipwho.is and api.ipify.org directly. Those providers see your IP — that is the point of the lookup — but ToolkitSmith never receives or stores it.',
      'No files, accounts, cookies or browsing history are sent by this tool.',
      'The provider-attempts list is built locally and disappears when the page closes.',
    ],
    faqs: [
      ['Does this tool work offline?', 'No. It needs an internet connection because it asks public IP services what address they see.'],
      ['Is my data uploaded?', 'No files or account data are uploaded. Your browser sends a plain request to the IP-lookup providers (Cloudflare, ipwho.is, ipify), which see your public IP as any web request would; ToolkitSmith has no server involved.'],
      ['Why do the location fields stay blank?', 'The provider that answered did not include location data — ipify returns only the IP address. The tool says so and leaves the fields blank instead of guessing.'],
      ['Why does the IP differ from what my device shows?', 'The tool reports the public address providers see. With a VPN, proxy or carrier-grade NAT this is the exit address, not the private address on your device.'],
      ['Which provider is used first?', 'Cloudflare’s metadata endpoint (speed.cloudflare.com/meta) is tried first because it returns IP, country, city and network organisation. ipwho.is and ipify are fallbacks if it fails.'],
    ],
  },

  'webrtc-leak-test': {
    intro:
      'WebRTC Leak Test starts a WebRTC peer connection with public STUN servers, gathers ICE candidates for about five seconds and lists every candidate it sees with its type and address. WebRTC historically exposed a device’s local network address to any website that asked, which could reveal your LAN setup even behind a VPN. Modern browsers mitigate this by hiding host candidates behind random mDNS .local names, but the behaviour varies by browser, extension and settings — so this test looks at what actually leaked. It also fetches your public IP from api.ipify.org to compare with any public or server-reflexive candidates. The verdict is one of: protected (only mDNS names), no local-IP leak (only public addresses, which websites can already see), warning (private LAN addresses exposed), or an explanation when no candidates were gathered at all.',
    bullets: [
      'Uses two STUN servers — stun.cloudflare.com:3478 and stun.l.google.com:19302 — to gather host, server-reflexive and relay candidates.',
      'Each candidate is shown on its own line as type — address, with mDNS .local addresses labelled as mDNS.',
      'Private IPv4/IPv6 addresses (10.x, 172.16–31.x, 192.168.x, fc/fd, fe80) trigger a warning; mDNS-only candidates are reported as protected.',
      'The public-IP comparison via api.ipify.org is best-effort; if it fails the candidate-based verdict is still shown.',
      'Run WebRTC test repeats the check and closes the previous peer connection so runs do not overlap.',
    ],
    steps: [
      'Open the page; the test runs automatically and the status line shows Running while candidates are gathered.',
      'Wait up to about five seconds for the status to read Done — the candidate list and verdict appear.',
      'Read the verdict: Protected means local addresses are hidden behind mDNS; Warning means a private LAN address is visible.',
      'Press Run WebRTC test again after changing browser settings, extensions or VPN to compare.',
    ],
    example:
      'On a modern Chrome or Edge browser the list typically shows a handful of mDNS host candidates such as “host — 8f2c…local” and maybe a server-reflexive candidate with the public IP. The verdict reads Protected, noting that local IPs are hidden and only the public IP appears. On an older browser or with certain extensions the list can include “host — 192.168.1.25”, and the verdict turns into a warning naming that address so the user knows a VPN alone is not hiding their LAN.',
    tips: [
      'A WebRTC leak does not reveal your browsing or files — it can reveal network addresses. The warning text is specific for that reason.',
      'If you use a VPN for privacy, test with the VPN connected; a public server-reflexive candidate that matches the VPN’s IP is expected.',
      'mDNS .local names are random per session and are not routable, so they count as protection.',
      'No candidates at all can mean WebRTC is disabled, blocked by an extension or your network blocks STUN — that is not a leak.',
    ],
    privacy: [
      'The only network requests are STUN traffic to stun.cloudflare.com:3478 and stun.l.google.com:19302 plus a JSON lookup at api.ipify.org for the comparison. Nothing is sent to ToolkitSmith.',
      'The candidate list stays in the page; no addresses are stored or logged by the tool.',
      'STUN servers see your public IP as any network service does, but not your local addresses or content.',
    ],
    faqs: [
      ['Does this WebRTC test work offline?', 'No. It needs an internet connection to reach STUN servers and to look up your public IP. Without the network, no candidates will be gathered.'],
      ['Is my data uploaded?', 'No files or account data are uploaded. Your browser sends STUN requests to the public STUN servers and looks up your public IP at api.ipify.org; only network addresses are involved and ToolkitSmith never sees them.'],
      ['Why do I see .local addresses?', 'Modern browsers replace your local host IP with a random mDNS name such as abc123.local before sharing it with sites. That is privacy protection, not a leak.'],
      ['Does a WebRTC leak expose my VPN?', 'A WebRTC leak can reveal a local LAN IP or, in some setups, your real public IP alongside the VPN. If the verdict warns about a private address or a public IP that differs from your VPN, tighten browser settings or disable WebRTC.'],
      ['Does this test work in every browser?', 'It needs RTCPeerConnection. Most desktop and mobile browsers have it; if WebRTC is disabled or blocked the status line reports an error or the verdict explains that no candidates were gathered.'],
    ],
  },

  'dns-lookup': {
    intro:
      'DNS Lookup queries a domain’s records over DNS-over-HTTPS, the same protocol browsers use for encrypted DNS. Enter a domain and choose a record type — A, AAAA, MX, TXT, NS, CNAME, SOA or PTR — and the tool asks Google Public DNS first and Cloudflare DNS as a fallback if the first service fails or returns something unusable. Results are shown as a table with the record name, type, TTL and data, and the status line translates the DNS response code: NOERROR for success, NXDOMAIN when the name does not exist, and a clear error when both resolvers fail. Input is normalised for you: a pasted URL has its scheme and path stripped, uppercase is lowered, trailing dots are removed and internationalised domain names are converted to Punycode. Only the domain and record type you enter are sent to the resolver.',
    bullets: [
      'Supports A, AAAA, MX, TXT, NS, CNAME, SOA and PTR records with a readable type column.',
      'Google Public DNS (dns.google/resolve) is tried first; Cloudflare DNS (cloudflare-dns.com/dns-query) is the automatic fallback.',
      'Results show Name, Type, TTL and Data for every answer row, plus a row count in the status line.',
      'Pasting https://Example.com/path/ is normalised to example.com; IDN names such as münchen.de are converted to Punycode.',
      'NXDOMAIN, NOERROR with no records and resolver failures each produce a distinct, readable message.',
    ],
    steps: [
      'Type a domain (or paste a URL) into the Domain name field — for example example.com.',
      'Choose the record type you need, such as MX for mail servers or TXT for verification records.',
      'Press Look up DNS or hit Enter; the status line shows Running and then Done with the resolver that answered.',
      'Read the result table or the explanation under it when the domain has no records of that type.',
    ],
    example:
      'A developer checking why email from a new domain is rejected sets the type to TXT and enters the domain: the table returns the SPF and verification strings with their TTLs. Switching the type to MX shows the mail provider’s hostnames. If the domain itself does not exist, the status line says Done — NXDOMAIN (domain not found) via Google DNS instead of showing an empty table with no explanation.',
    tips: [
      'DNS caching means a record you just changed can take minutes to hours to appear — the TTL column tells you how long resolvers may keep the old value.',
      'For SPF, DMARC or verification checks, TXT is the right type; the quoted strings in the data column are returned exactly as DNS stores them.',
      'Use a fully qualified domain; a bare label like “localhost” is not a public internet name.',
      'If Google DNS fails and Cloudflare answers, the status line names the fallback so you know which resolver produced the result.',
    ],
    privacy: [
      'Queries go directly from your browser to Google Public DNS (dns.google) and, if needed, Cloudflare DNS (cloudflare-dns.com). ToolkitSmith has no server in the path.',
      'Only the domain name and record type you type are sent; no files, accounts or history are included.',
      'The resolver sees your IP as any web request does. If you prefer a resolver that does not log, use a network-level DNS setting instead.',
    ],
    faqs: [
      ['Does this DNS lookup work offline?', 'No. It needs an internet connection because it sends DNS-over-HTTPS queries to Google Public DNS and Cloudflare.'],
      ['Is my data uploaded?', 'No files or account data are uploaded. Only the domain name and record type you enter are sent to the DNS-over-HTTPS resolver (Google, then Cloudflare as fallback); ToolkitSmith never sees the query.'],
      ['What do NOERROR and NXDOMAIN mean?', 'NOERROR means the DNS server answered — there may still be zero records of the type you asked for. NXDOMAIN means the domain name does not exist in DNS at all.'],
      ['Why are my TXT records shown with quotes?', 'DNS stores TXT records as one or more quoted character strings. The Data column shows them as returned; the quotes are part of the DNS representation, not extra characters you should remove when copying.'],
      ['Can I look up PTR records?', 'Yes — choose PTR. Note that PTR lookups expect an IP-style name (reverse DNS), so results depend on the resolver handling that format.'],
    ],
  },

  'whois-lookup': {
    intro:
      'WHOIS Lookup retrieves public domain registration data through RDAP, the structured modern replacement for legacy WHOIS. Type a domain and the tool fetches its registry record from rdap.org — which redirects to the authoritative registry — and falls back to Verisign’s RDAP endpoint for .com and .net if that fails. The result is shown as readable “Label: value” rows: the domain name, registration status, registrar and IANA registrar ID, registration, expiration and last-changed dates, nameservers, DNSSEC signing state, and an abuse email or phone when the registry publishes one. RDAP only covers TLDs that publish RDAP data — all generic TLDs and most country-code TLDs, but not every legacy ccTLD — and some TLDs redact registrant contact details for privacy. A 404 means no record was found, a 429 means the service rate-limited the request, and both are explained in plain language.',
    bullets: [
      'Uses RDAP (JSON) via rdap.org, with a Verisign RDAP fallback for .com and .net domains.',
      'Extracts domain name, status flags, registrar name and IANA ID, key dates, nameservers, DNSSEC state and abuse contact.',
      'Each field is shown as one row in the form “Label: value” so it is easy to read or copy.',
      'Clear messages distinguish “not found” (404), “rate limited” (429), invalid syntax and network errors.',
      'Input is normalised — a pasted URL or uppercase domain is reduced to the bare host name.',
    ],
    steps: [
      'Enter a domain name such as example.com in the Domain name field.',
      'Press Look up WHOIS or hit Enter; the status line shows Running while the registry is queried.',
      'Read the rows: Domain, Status, Registrar, dates, Nameservers, DNSSEC and abuse contact when available.',
      'If no rows appear, the status line explains whether the TLD lacks RDAP data, the domain was not found or the service was unreachable.',
    ],
    example:
      'Checking a domain before buying it: the lookup returns Registered 1995-08-14, Expires 2027-08-13, Status “client delete prohibited, client transfer prohibited, client update prohibited”, Registrar “Example Registrar, LLC” with an IANA ID, three nameservers and DNSSEC “Signed”. Those fields tell the buyer the domain is established, locked against transfer and DNSSEC-signed — without ever exposing the registrant’s private contact details, which registries generally redact anyway.',
    tips: [
      'RDAP data is what the registry publishes; registrant name, address and email are often redacted for privacy, so their absence is normal.',
      'An expiration date is the registry date, not a guarantee the owner will renew — check the status flags for pending delete or redemption periods.',
      'ccTLDs that do not publish RDAP (some legacy country registries) return an error; use the registry’s own WHOIS page for those.',
      'Dates from RDAP are UTC timestamps; the tool displays them exactly as the registry returns them.',
    ],
    privacy: [
      'The domain you type is sent from your browser to rdap.org (and Verisign’s RDAP endpoint for .com/.net if needed). ToolkitSmith has no server in the path.',
      'No files or account data are uploaded; only the domain name is transmitted.',
      'The registry service sees your IP address as any web request does. The lookup results are public registry data.',
    ],
    faqs: [
      ['Does this WHOIS lookup work offline?', 'No. It needs an internet connection to query RDAP services for the domain you enter.'],
      ['Is my data uploaded?', 'No files or account data are uploaded. Only the domain name you enter is sent to the RDAP service (rdap.org, with Verisign as a .com/.net fallback); ToolkitSmith never sees it.'],
      ['Why is the registrant’s name missing?', 'Most registries redact personal registrant data for privacy, in line with GDPR and ICANN’s temporary specification. RDAP still returns the registrar, statuses, dates and nameservers.'],
      ['What is the difference between WHOIS and RDAP?', 'WHOIS is the older plain-text protocol with inconsistent formats. RDAP is its structured JSON successor, with proper HTTP status codes, standard field names and a registry redirect mechanism — which is what this tool reads.'],
      ['Why do I get “no RDAP record found”?', 'Either the domain is not registered, or its country-code TLD does not publish RDAP data. The status line reports HTTP 404 when the lookup itself succeeded but there is no record.'],
    ],
  },

  'http-header-checker': {
    intro:
      'HTTP Header Checker requests a URL from your browser and reports what JavaScript is allowed to see: the HTTP status code and status text, the final URL after redirects, whether a redirect was followed, the elapsed time in milliseconds and the response headers the browser exposes. That last part is where browsers differ from command-line tools like curl. For cross-origin requests, the browser only exposes a handful of “CORS-safelisted” headers — typically Content-Type, Date and a few others — unless the server explicitly sends Access-Control-Expose-Headers. If the server blocks cross-origin reads altogether, the first fetch fails with a TypeError; the tool then makes an opaque no-cors request to confirm the host is reachable and reports timing only, with an explicit caveat that status and headers could not be read. The caveat is repeated in the page copy so the limits are never mistaken for a server problem.',
    bullets: [
      'Normalises the address — typing example.com is treated as https://example.com/ — and accepts http and https only.',
      'Reports status code and text, final URL, redirect flag, elapsed time and response type.',
      'Lists every response header the browser exposes, sorted alphabetically, with a count of readable headers.',
      'Falls back to an opaque no-cors request when CORS blocks reading, so reachability and timing are still reported.',
      'Explains clearly that a browser cannot read headers a server hides — that is a CORS rule, not a bug in the tool.',
    ],
    steps: [
      'Enter a URL in the Page URL field, such as https://example.com or example.com.',
      'Press Check headers or hit Enter; the status line shows Running and then Done with the status code and elapsed time.',
      'Read the rows: Status, Final URL, Elapsed, Response type and the readable header list.',
      'If the server refused CORS, read the opaque-response note — the row says reachable and explains what could not be read.',
    ],
    example:
      'An engineer debugging a new page runs the checker on https://example.com: it returns “Status: 200 OK”, “Elapsed: 82 ms” and a short list with content-type and date. The list is short because the server does not send Access-Control-Expose-Headers, not because those are the only headers the server sent — a note in the results says exactly that. On an internal host with CORS enabled, the full list including cache-control and server appears. On a public site that blocks cross-origin reads, the tool still shows that the host answered in 95 ms.',
    tips: [
      'To see every header a server sends, use curl or the browser’s DevTools Network panel — a web page cannot bypass CORS.',
      'Check the Final URL row to see where redirects landed; a 301 to a different host is common and invisible in a simple status check.',
      'Elapsed time includes the full request from the browser, so CDN cache hits are usually fast and origin misses slower.',
      'HTTPS sites cannot always be requested from an HTTPS page if their certificates or mixed-content rules interfere; try the exact URL from the error line.',
    ],
    privacy: [
      'The browser requests only the URL you enter and shows the response metadata back to you. ToolkitSmith never sees the request or the headers.',
      'No files or account data are uploaded; the URL you type is sent to the target server as any page visit would be.',
      'The target server sees your IP address and request headers the browser sends, just like a normal visit.',
    ],
    faqs: [
      ['Does this header checker work offline?', 'No. It needs an internet connection to request the URL you enter.'],
      ['Is my data uploaded?', 'No files or account data are uploaded. Only the URL you enter is requested, directly from your browser to that server; ToolkitSmith has no server in the path.'],
      ['Why do I only see a few headers?', 'Browsers only expose CORS-safelisted headers to cross-origin JavaScript unless the server sends Access-Control-Expose-Headers. curl can see every header; a web page cannot.'],
      ['Why does it say the response is opaque?', 'The server blocked the CORS read, so the browser refused to reveal the status or headers. The tool then confirmed with an opaque no-cors request that the host is reachable and reports the timing only.'],
      ['Can it check POST requests or custom headers?', 'No. The checker sends a plain GET, which is what most header and redirect checks need and avoids causing side effects on the target server.'],
    ],
  },

  'port-checker': {
    intro:
      'Port Checker tests whether a host and port answer an HTTP request from your browser. A web page cannot open raw TCP sockets, so this is an HTTP reachability test rather than a TCP connect scan: the browser sends a no-cors request to https://host:port/ (or http:// on ports 80 and 8080) with a six-second timeout. If the request completes — even as an opaque response the page cannot read — the result is marked open, meaning a web service or a filter answered. If the request fails or times out, the result is marked unknown, not closed, because the port may be closed, blocked by a firewall, or running a non-HTTP service such as SSH, SMTP or MySQL that a browser cannot speak to. The page states this limitation in the tool copy, the result text and the FAQ so nobody mistakes “unknown” for proof a port is shut.',
    bullets: [
      'Accepts a host name or IP and a port from 1 to 65535; the port field defaults to 443.',
      'Uses https:// by default and http:// when the port is 80 or 8080, with a six-second timeout.',
      'Result state is open (request completed) or unknown (request failed or timed out) — each with a plain-language explanation.',
      'The detail line names the host, port and protocol so it is clear what was tested.',
      'Works for web servers and proxies; explicitly cannot reliably test non-HTTP ports, which browsers cannot connect to.',
    ],
    steps: [
      'Enter a host name or IP address in the Host field and a port number in the Port field (443 is the default).',
      'Press Check port or hit Enter; the status line shows Running and then Done.',
      'Read the result: Open / reachable means an HTTP request completed; Unknown means no HTTP answer inside six seconds, with the possible reasons listed.',
      'Try a known HTTP port such as 443 or 80 to confirm the host is up before testing other ports.',
    ],
    example:
      'A home server is meant to expose a web panel on port 8443. Testing host.example.com:8443 returns Open / reachable — the browser got an opaque response, so an HTTPS service is listening. Testing the same host on port 8080 returns Unknown after the timeout: the page correctly does not claim the port is closed, because a firewall may be dropping the request or a non-HTTP service may be running there. The user then checks the router and firewall logs, which the browser cannot see.',
    tips: [
      'Open means an HTTP(S) service answered — it does not prove which service, only that something on that port replied to an HTTP request.',
      'Unknown is the honest answer for most failed checks: closed, filtered and non-HTTP all look the same to a browser.',
      'For ports 22, 25, 3306 and other non-HTTP services, use a server-side tool such as nc or telnet instead of a web page.',
      'On HTTPS ports the browser establishes TLS first; a server with an invalid certificate may fail before answering, which also reads as Unknown.',
    ],
    privacy: [
      'The browser sends one HTTP request to the host and port you enter. ToolkitSmith never sees the request or the result.',
      'No files or account data are uploaded; the host name and port are the only inputs transmitted to the target.',
      'The target host sees your IP address and request as any visit would.',
    ],
    faqs: [
      ['Does this port checker work offline?', 'No. It needs an internet connection to send the HTTP test request to the host and port you enter.'],
      ['Is my data uploaded?', 'No files or account data are uploaded. Your browser sends one anonymous HTTP request to the host and port you enter; only that host sees your IP and the request.'],
      ['Why does it say Unknown instead of Closed?', 'Because a browser cannot open raw TCP connections. A failed HTTP request could mean the port is closed, blocked by a firewall, or running a non-HTTP service — the tool reports all three possibilities instead of guessing.'],
      ['Can I check whether SSH (port 22) or a database port is open?', 'Not reliably. Those services do not speak HTTP and browsers cannot open raw TCP sockets, so the check will usually read Unknown. Use a command-line tool like nc or telnet for non-HTTP ports.'],
      ['What does Open mean exactly?', 'It means the browser’s HTTP(S) request completed within six seconds — an opaque response was received. A web server, proxy or filter on that port answered; the tool cannot read which.'],
    ],
  },
};
