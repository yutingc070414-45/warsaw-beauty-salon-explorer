import requests
from bs4 import BeautifulSoup
import json
import csv

with open("urls.txt", "r") as f:
    urls = f.readlines()

salons = []

for i, url in enumerate(urls, start=1):

    print("Processing", i)

    url = url.strip()

    response = requests.get(
        url,
        headers={"User-Agent": "Mozilla/5.0"}
    )

    soup = BeautifulSoup(response.text, "html.parser")

    script = soup.find(
        "script",
        attrs={"data-hid": "ld-json-0"}
    )

    if not script:
        print("Skipped:", url)
        continue

    try:
        data = json.loads(script.string)
    except Exception:
        print("JSON Error:", url)
        continue

    address = data.get("address", {}).get("streetAddress", "")

    rating = data.get("aggregateRating", {}).get("ratingValue")

    review_count = data.get("aggregateRating", {}).get("reviewCount")

    services = ", ".join(
        offer.get("name", "")
        for offer in data.get("makesOffer", [])
    )

    district = address.split(",")[-1].strip() if "," in address else ""

    salon = {
        "Id": i,
        "Name": data.get("name"),
        "Address": address,
        "District": district,
        "Phone": "",
        "Website": data.get("url"),
        "Services": services,
        "Price_range": data.get("priceRange"),
        "Rating": rating,
        "Review_count": review_count,
        "Image_url": data.get("image")
    }

    salons.append(salon)

with open("salons_133.csv", "w", newline="", encoding="utf-8") as file:

    writer = csv.DictWriter(
        file,
        fieldnames=[
            "Id",
            "Name",
            "Address",
            "District",
            "Phone",
            "Website",
            "Services",
            "Price_range",
            "Rating",
            "Review_count",
            "Image_url"
        ]
    )

    writer.writeheader()
    writer.writerows(salons)

print("Saved", len(salons), "salons to salons_133.csv")