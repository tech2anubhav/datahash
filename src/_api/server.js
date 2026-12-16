// get country list
export async function getCountries({
  setCountries,
  setError,
  setLoading,
  setRefresh,
}) {
  try {
    setLoading(true);
    const res = await fetch(
      "https://engagements.vehub.live/roas_calcapi/api/country_list.php"
    );
    const { data, message, status } = await res.json();
    if (status === true) {
      if (message === "Data Found" && data && data.length) {
        setError(null);
        await setCountries(
          data.map((country) => ({
            code: country[2],
            country: country[1],
            id: country[0],
            key: country[0],
            value: country[1],
            customData: country[1],
            link: country[1].toLowerCase(),
          }))
        );
        // setTimeout(() => {
        //   setRefresh((prev) => !prev);
        //   setLoading(false);
        // }, 500);
      } else setError(message);
      setLoading(false);
    }
  } catch (err) {
    setLoading(false);
    setError(err.message);
  }
}

// get loss amount
export async function getLossAmount({
  body,
  navigate,
  updateResult,
  setError,
  setLoading,
}) {
  try {
    setLoading(true);
    let res = await fetch(
      "https://engagements.vehub.live/roas_calcapi/api/get_loss_amount.php",
      {
        method: "POST",
        body,
      }
    );

    const { data, message, status } = await res.json();
    if (status === true) {
      if (message === "Data Found" && data) {
        await updateResult(data);
        const navigateInterval = setInterval(() => {
          navigate();
          setLoading(false);
          clearInterval(navigateInterval);
        }, 1000);
      } else {
        setError(message);
        setLoading(false);
      }
    }
  } catch (err) {
    setLoading(false);
    setError(err.message);
  }
}

// get recovery cost
export async function getRecoveryCost({
  activateOptions,
  body,
  hideHole,
  inputs,
  setError,
  setLoading,
  updateCost,
}) {
  try {
    let res = await fetch(
      "https://engagements.vehub.live/roas_calcapi/api/get_recovery_amount.php",
      {
        method: "POST",
        body,
      }
    );

    const { data, message, status } = await res.json();
    if (status === true) {
      if (message === "Success" && data) {
        setError(null);
        let keys = [];
        for (let key in inputs) {
          keys.push(inputs[key]);
        }
        activateOptions(keys);
        setTimeout(() => {
          hideHole(keys);
        }, 1200);
        keys = [];
        for (let key in data) {
          if (data[key]) {
            keys.push(key);
          }
        }
        if (keys.length) {
          updateCost(data);
        } else {
          setError("No data found..");
          setTimeout(() => {
            setError(null);
          }, 5000);
        }
      } else {
        setError(message);
      }
    }
    setLoading(null);
  } catch (err) {
    setLoading(null);
    setError(err.message);
  }
}
