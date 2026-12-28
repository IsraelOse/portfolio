#!/usr/bin/env bash
# Checks the published site. Prints every result and fails if any check fails.
host=iooanalytics.com
failed=0
check() { # check "what should be true" command...
  local name=$1; shift
  if "$@" >/dev/null 2>&1; then echo "ok    $name"; else echo "::error::$name"; failed=1; fi
}
body() { curl -fsS --max-time 20 "$1"; }
redirects() { [[ $(curl -s --max-time 20 -o /dev/null -w '%{redirect_url}' "$1") == "$2" ]]; }
status() { [[ $(curl -s --max-time 20 -o /dev/null -w '%{http_code}' "$1") == "$2" ]]; }
certificate() { openssl s_client -connect "$1:443" -servername "$1" </dev/null 2>/dev/null | openssl x509 "${@:2}"; }
contains() { grep -qF -- "$1" <<<"$2"; }

home=$(body "https://$host/")
sitemap=$(body "https://$host/sitemap.xml")

check "plain http is sent to https" redirects "http://$host/" "https://$host/"
check "www is sent to the main address" redirects "https://www.$host/" "https://$host/"
check "certificate is valid for 14 more days" certificate "$host" -noout -checkend 1209600
check "unknown addresses return 404" status "https://$host/no-such-page" 404
check "pages carry the security policy" contains 'http-equiv="Content-Security-Policy"' "$home"
check "home page can be indexed" test -z "$(grep -io '<meta name="robots"[^>]*noindex' <<<"$home")"
check "robots.txt points to the sitemap" contains "Sitemap: https://$host/sitemap.xml" "$(body "https://$host/robots.txt")"
check "sitemap lists the home page" contains "<loc>https://$host/</loc>" "$sitemap"
while read -r url; do check "$url loads" status "$url" 200; done < <(grep -oP '(?<=<loc>)[^<]+' <<<"$sitemap")

echo; echo "Certificate:"; certificate "$host" -noout -issuer -enddate -ext subjectAltName
echo "DNS:"
for q in "$host CAA" "$host TXT" "_dmarc.$host TXT" "$host DS"; do echo "$q: $(dig +short $q @1.1.1.1 | tr '\n' ' ')"; done
echo "DNSSEC validated: $(dig +dnssec "$host" A @1.1.1.1 | grep -q 'flags:.* ad' && echo yes || echo no)"
exit $failed
