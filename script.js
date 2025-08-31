document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('records.html')) {
        loadBookings();
    }
});

async function submitBooking() {
    const guestName = document.getElementById('guest-name').value;
    const roomType = document.getElementById('room-type').value;
    const checkIn = document.getElementById('check-in').value;
    const checkOut = document.getElementById('check-out').value;

    if (!guestName || !roomType || !checkIn || !checkOut) {
        document.getElementById('booking-message').textContent = 'Please fill in all fields.';
        document.getElementById('booking-message').style.color = 'red';
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ guestName, roomType, checkIn, checkOut }),
        });

        if (response.ok) {
            document.getElementById('booking-message').textContent = 'Booking submitted successfully!';
            document.getElementById('booking-message').style.color = 'green';
            document.getElementById('guest-name').value = '';
            document.getElementById('room-type').value = 'Single';
            document.getElementById('check-in').value = '';
            document.getElementById('check-out').value = '';
        } else {
            document.getElementById('booking-message').textContent = 'Error submitting booking.';
            document.getElementById('booking-message').style.color = 'red';
        }
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('booking-message').textContent = 'Error connecting to server.';
        document.getElementById('booking-message').style.color = 'red';
    }
}

async function loadBookings() {
    try {
        const response = await fetch('http://localhost:3000/bookings');
        const bookings = await response.json();
        const tableBody = document.getElementById('booking-table-body');
        tableBody.innerHTML = '';
        bookings.forEach(booking => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${booking.guest_name}</td>
                <td>${booking.room_type}</td>
                <td>${booking.check_in}</td>
                <td>${booking.check_out}</td>
                <td><button class="delete-button" onclick="deleteBooking(${booking.id})">Delete</button></td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error:', error);
    }
}

async function deleteBooking(id) {
    try {
        const response = await fetch(`http://localhost:3000/bookings/${id}`, {
            method: 'DELETE',
        });
        if (response.ok) {
            loadBookings();
        } else {
            console.error('Error deleting booking');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}