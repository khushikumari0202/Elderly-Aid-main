
document.addEventListener('DOMContentLoaded', async () => {


    const volunteerName = localStorage.getItem('userName') || 'elderly';
    document.getElementById('elderName').textContent = volunteerName;

    // Get Elderly ID 
    const elderlyId = localStorage.getItem('userId');

    const taskStatusElement = document.getElementById('taskStatus');
    if (taskStatusElement) {
        taskStatusElement.textContent = `Task Status: ${latestTask.status}`;
    }

    // Fetch Elderly User Data
    async function fetchElderlyData() {
        try {
            if (!elderlyId) {
                alert('User not authenticated. Redirecting to login...');
                window.location.href = '../pages/loginPage.html';
                return;
            }

            const response = await fetch(`${config.API_URL}/users/${elderlyId}`);
            if (!response.ok) throw new Error('Failed to fetch elderly data');

            const elderlyUser = await response.json();

            // Populate Profile Info
            if (document.getElementById('elderName')) {
                document.getElementById('elderName').textContent = elderlyUser.name || 'Dear Elder';
            }
            if (document.getElementById('elderAge')) {
                document.getElementById('elderAge').textContent = elderlyUser.age || '--';
            }
            if (document.getElementById('elderLocation')) {
                document.getElementById('elderLocation').textContent = elderlyUser.location || '--';
            }
            if (document.getElementById('elderNeeds')) {
                document.getElementById('elderNeeds').textContent = elderlyUser.needs || '--';
            }
            if (document.getElementById('elderHealth')) {
                document.getElementById('elderHealth').textContent = elderlyUser.healthConditions || '--';
            }
            if (document.getElementById('elderContact')) {
                document.getElementById('elderContact').textContent = elderlyUser.contact || '--';
            }

            // Show Task Status and Rejection Message if Available
            if (elderlyUser.tasks && elderlyUser.tasks.length > 0) {
                const latestTask = elderlyUser.tasks[elderlyUser.tasks.length - 1];

                const taskStatusElement = document.getElementById('taskStatus');
                if (taskStatusElement) {
                    taskStatusElement.textContent = `Task Status: ${latestTask.status}`;
                }

                if (latestTask.status === 'rejected' && latestTask.rejectionMessage) {
                    const rejectionElement = document.getElementById('rejectionMessage');
                    if (rejectionElement) {
                        rejectionElement.textContent = `Request Rejected: ${latestTask.rejectionMessage}`;
                    }
                }
            }

        } catch (error) {
            console.error('Error fetching elderly data:', error);
            //alert('Error loading profile.');
        }
    }

    // Fetch Volunteers from Backend
    async function fetchVolunteers() {
        try {
            const response = await fetch(`${config.API_URL}/volunteers`);
            if (!response.ok) throw new Error('Failed to fetch volunteers');

            const volunteers = await response.json();

            const volunteerList = document.getElementById('volunteerList');
            if (volunteers.length === 0) {
                volunteerList.textContent = 'No available volunteers yet.';
            } else {
                volunteerList.innerHTML = volunteers.map(v => `
                        <div class="volunteer-card">
                            <p><strong>Name:</strong> ${v.name}</p>
                            <p><strong>Skills:</strong> ${v.skills}</p>
                            <p><strong>Location:</strong> ${v.location}</p>
                            <p><strong>Availability:</strong> ${v.availability}</p>
                            <p><strong>Payment Rate:</strong> $${v.paymentRate || 'N/A'}</p>
                        </div>
                    `).join('');
            }
        } catch (error) {
            console.error('Error fetching volunteers:', error);
            //alert('Error loading volunteers.');
        }
    }

    async function submitRequest(e) {
        e.preventDefault();

        const formData = new FormData();
        formData.append('helpType', document.getElementById('helpType').value);
        formData.append('urgency', document.getElementById('urgency').value);
        formData.append('preferredTime', document.getElementById('preferredTime').value);
        formData.append('location', document.getElementById('location').value);
        formData.append('budget', document.getElementById('budget').value);
        formData.append('createdBy', elderlyId);
        formData.append('medicalHistory', document.getElementById('medicalHistory').medicalHistoryFile);

        const medicalHistoryFile = document.getElementById('medicalHistory').files[0];
        if (medicalHistoryFile) {
            formData.append('medicalHistory', medicalHistoryFile);
        }

        try {
            const response = await fetch(`${config.API_URL}/tasks`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error('Failed to submit request');

            alert('Assistance request submitted successfully!');
            e.target.reset();
        } catch (error) {
            console.error('Error submitting request:', error);
            alert('Error submitting request.');
        }
    }


    // Logout Functionality
    window.logout = function () {
        localStorage.removeItem('userId'); // Clear user session
        alert('Logged out successfully.');
        window.location.href = 'loginPage.html';
    };

    // Initialize Dashboard
    await fetchElderlyData();
    await fetchVolunteers();

    // Attach event listener for request submission
    document.getElementById('request-form').addEventListener('submit', submitRequest);

});