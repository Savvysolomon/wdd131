const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

document.addEventListener("DOMContentLoaded", () => {
    // populate product dropdown
    const productSelect = document.querySelector("#productName");
    if (productSelect) {
        products.forEach(product => {
            const option = document.createElement("option");
            option.value = product.id;
            // capitalize words for clean display
            option.textContent = product.name.replace(/\b\w/g, char => char.toUpperCase());
            productSelect.appendChild(option);
        });
    }

    // track review counter via localStorage
    const counterDisplay = document.querySelector("#reviewCounter");
    if (counterDisplay) {
        let reviewCount = Number(window.localStorage.getItem("reviewCount-ls")) || 0;
        reviewCount++;
        localStorage.setItem("reviewCount-ls", reviewCount);
        counterDisplay.textContent = reviewCount;
    }

    // common footer dates
    const currentYear = document.querySelector("#currentyear");
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    const lastModified = document.querySelector("#lastModified");
    if (lastModified) {
        lastModified.textContent = `Last Modification: ${document.lastModified}`;
    }
});
