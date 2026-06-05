import requests
from bs4 import BeautifulSoup

salon_urls = set()

for page in range(1, 9):

    if page == 1:
        url = "https://booksy.com/pl-pl/s/3_warszawa?locationHash=here%253Acm%253Anamedplace%253A20627780&query=beauty%20salon"
    else:
        url = f"https://booksy.com/pl-pl/s/3_warszawa?businessesPage={page}&locationHash=here%3Acm%3Anamedplace%3A20627780&query=beauty%20salon"

    print(f"Processing page {page}...")

    response = requests.get(
        url,
        headers={"User-Agent": "Mozilla/5.0"}
    )

    soup = BeautifulSoup(response.text, "html.parser")

    links = soup.find_all("a")

    for link in links:
        href = link.get("href")

        if (
            href
            and href.startswith("/pl-pl/")
            and "_3_warszawa" in href
            and "businessesPage" not in href
            and "/s/" not in href
        ):
            salon_urls.add(
                "https://booksy.com" + href.split("#")[0]
            )

print(f"\nFound {len(salon_urls)} unique salons\n")

with open("urls.txt", "w") as f:
    for url in sorted(salon_urls):
        f.write(url + "\n")

print("Saved to urls.txt")