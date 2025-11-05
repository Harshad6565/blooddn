// Toggle other city input field
function toggleOtherCityInput(selectElement, otherInputId) {
    const otherInput = document.getElementById(otherInputId);
    if (selectElement.value === 'others') {
        otherInput.style.display = 'block';
        otherInput.required = true;
    } else {
        otherInput.style.display = 'none';
        otherInput.required = false;
        otherInput.value = '';
    }
}

// Save donor data with duplicate + contact validation
document.getElementById("donorForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    let cityValue = document.getElementById("city").value;
    if (cityValue === 'others') {
        cityValue = document.getElementById("otherCity").value.trim().toLowerCase();
    } else {
        cityValue = cityValue.toLowerCase();
    }

    let donor = {
        name: document.getElementById("name").value.trim(),
        city: cityValue,
        bloodGroup: document.getElementById("bloodGroup").value,
        contact: document.getElementById("contact").value.trim()
    };

    // Validate if city is provided when others is selected
    if (document.getElementById("city").value === 'others' && !donor.city) {
        alert("Please specify your city.");
        return;
    }

    let donors = JSON.parse(localStorage.getItem("donors")) || [];

    // Contact number validation
    if (!/^\d{10}$/.test(donor.contact)) {
        alert("Contact number must be 10 digits.");
        return;
    }

    // Duplicate check
    let exists = donors.some(d => 
        d.name.toLowerCase() === donor.name.toLowerCase() &&
        d.city === donor.city &&
        d.bloodGroup === donor.bloodGroup
    );

    if (exists) {
        alert("This donor is already registered!");
    } else {
        donors.push(donor);
        localStorage.setItem("donors", JSON.stringify(donors));
        alert("Donor registered successfully!");
        this.reset();
        // Hide other city input after reset
        document.getElementById("otherCity").style.display = 'none';
    }
});

// Search donor
document.getElementById("searchForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    let searchCity = document.getElementById("searchCity").value;
    if (searchCity === 'others') {
        searchCity = document.getElementById("otherSearchCity").value.trim().toLowerCase();
    } else {
        searchCity = searchCity.toLowerCase();
    }

    // Validate if city is provided when others is selected
    if (document.getElementById("searchCity").value === 'others' && !searchCity) {
        alert("Please specify city to search.");
        return;
    }

    let searchGroup = document.getElementById("searchBloodGroup").value;

    let donors = JSON.parse(localStorage.getItem("donors")) || [];
    let results = donors.filter(d => d.bloodGroup === searchGroup && d.city === searchCity);

    let resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    if (results.length > 0) {
        results.forEach(d => {
            let card = document.createElement("div");
            card.className = "donor-card";
            card.innerHTML = `<strong>${d.name}</strong><br>
                            Blood Group: ${d.bloodGroup}<br>
                            City: ${d.city}<br>
                            Contact: ${d.contact}`;
            resultsDiv.appendChild(card);
        });
    } else {
        resultsDiv.innerHTML = "<p style='color:red;'>No donors found.</p>";
    }
});

// Clear all donors (reset localStorage)
document.getElementById("clearAll").addEventListener("click", function() {
    if (confirm("Are you sure you want to clear all donors?")) {
        localStorage.removeItem("donors");
        document.getElementById("results").innerHTML = "";
        alert("All donors cleared!");
    }
});

// Scroll animations - ADD THIS AT THE END
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        observer.observe(section);
    });
});