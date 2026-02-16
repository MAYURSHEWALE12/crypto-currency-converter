const convert = async () => {
    const amount = Number(document.getElementById("amount").value);
    const from = document.getElementById("from").value;
    const toSelect = document.getElementById("to");
    const resultDiv = document.getElementById("result");

    const targets = [...toSelect.selectedOptions].map(o => o.value);


    if (!amount || targets.length === 0) {
        resultDiv.innerHTML = "❌ Enter amount & select currencies";
        return;
    }

    resultDiv.innerHTML = "⏳ Fetching live prices...";

    try {

           //Build API request

        const cryptoIds = ["bitcoin", "ethereum"];
        const fiatCurrencies = ["usd", "inr"];

        const res = await fetch(
            `https://api.coingecko.com/api/v3/simple/price?ids=${cryptoIds.join(",")}&vs_currencies=${fiatCurrencies.join(",")}&include_last_updated_at=true`
        );

        const prices = await res.json();

           //Convert input → USD

        let amountInUSD;

        if (from === "bitcoin") {
            amountInUSD = amount * prices.bitcoin.usd;
        } else if (from === "ethereum") {
            amountInUSD = amount * prices.ethereum.usd;
        } else if (from === "inr") {
            amountInUSD = amount / prices.bitcoin.inr * prices.bitcoin.usd;
        } else {
            amountInUSD = amount; // USD
        }

 
          //Convert USD → targets

        let output = "";

        targets.forEach(target => {
            let converted;

            if (target === "bitcoin") {
                converted = amountInUSD / prices.bitcoin.usd;
            } else if (target === "ethereum") {
                converted = amountInUSD / prices.ethereum.usd;
            } else if (target === "inr") {
                converted = amountInUSD / prices.bitcoin.usd * prices.bitcoin.inr;
            } else {
                converted = amountInUSD; // USD
            }

            output += `
                <p>
                    ${converted.toFixed(6)} ${target.toUpperCase()}
                </p>
            `;
        });

        resultDiv.innerHTML = output;

    } catch (error) {
        console.error(error);
        resultDiv.innerHTML = "⚠️ Failed to fetch live prices";
    }
};
