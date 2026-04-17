/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

var app = {
    // Application Constructor
    initialize: function() {
        document.addEventListener('deviceready', this.onDeviceReady.bind(this), false);
        this.setupEventListeners();
    },

    // Setup Event Listeners
    setupEventListeners: function() {
        var loginForm = document.getElementById('loginForm');
        var submitBtn = document.getElementById('submitBtn');
        var resetBtn = document.getElementById('resetBtn');

        // Form submission
        loginForm.addEventListener('submit', app.handleLogin.bind(this));

        // Reset button (form reset handled automatically by HTML)
        resetBtn.addEventListener('click', app.handleReset.bind(this));
    },

    // Cordova Device Ready Event
    onDeviceReady: function() {
        console.log('Device is ready');
        console.log('Running cordova-' + cordova.platformId + ' ' + cordova.version);
        
        // Display message on device ready
        console.log('Login App initialized successfully');
    },

    // Handle Login Submit
    handleLogin: function(event) {
        event.preventDefault();

        var username = document.getElementById('username').value;
        var password = document.getElementById('password').value;

        // Validation
        if (!username || !username.trim()) {
            app.showAlert('Please enter a username');
            return;
        }

        if (!password || !password.trim()) {
            app.showAlert('Please enter a password');
            return;
        }

        if (username.length < 3) {
            app.showAlert('Username must be at least 3 characters long');
            return;
        }

        if (password.length < 6) {
            app.showAlert('Password must be at least 6 characters long');
            return;
        }

        // Simulate login process
        app.showLoading(true);

        // Simulate network delay
        setTimeout(function() {
            app.showLoading(false);
            
            // Mock authentication (replace with actual backend call)
            var mockUsers = [
                { username: 'admin', password: 'admin123' },
                { username: 'user', password: 'user123' },
                { username: 'demo', password: 'demo123' }
            ];

            var userFound = mockUsers.find(function(user) {
                return user.username === username && user.password === password;
            });

            if (userFound) {
                app.showSuccessMessage('Login Successful! Welcome, ' + username);
                // Redirect to dashboard after 2 seconds
                setTimeout(function() {
                    console.log('User logged in: ' + username);
                    // In a real app, navigate to dashboard
                    // window.location.href = 'dashboard.html';
                }, 2000);
            } else {
                app.showAlert('Invalid username or password');
            }
        }, 1500);
    },

    // Handle Reset Button
    handleReset: function(event) {
        event.preventDefault();
        
        var username = document.getElementById('username').value;
        var password = document.getElementById('password').value;

        if (!username && !password) {
            app.showAlert('Form is already empty');
            return;
        }

        // Show confirmation dialog
        app.showConfirm(
            'Clear all fields?',
            'Are you sure you want to reset the form?',
            function(buttonIndex) {
                if (buttonIndex === 1) {
                    // User confirmed - reset form
                    document.getElementById('loginForm').reset();
                    document.getElementById('username').focus();
                    console.log('Form reset by user');
                }
            }
        );
    },

    // Show Alert Message
    showAlert: function(message) {
        if (typeof navigator !== 'undefined' && navigator.notification) {
            // Use Cordova notification if available
            navigator.notification.alert(
                message,
                null,
                'Login App',
                'OK'
            );
        } else {
            // Fallback to browser alert
            alert(message);
        }
    },

    // Show Confirmation Dialog
    showConfirm: function(title, message, callback) {
        if (typeof navigator !== 'undefined' && navigator.notification) {
            // Use Cordova notification if available
            navigator.notification.confirm(
                message,
                callback,
                title,
                ['Yes', 'No']
            );
        } else {
            // Fallback to browser confirm
            var result = confirm(message);
            callback(result ? 1 : 2);
        }
    },

    // Show Success Message
    showSuccessMessage: function(message) {
        console.log('Login Success: ' + message);
        
        // You can display a success message or toast notification here
        if (typeof navigator !== 'undefined' && navigator.notification) {
            navigator.notification.alert(
                message,
                null,
                'Success',
                'OK'
            );
        } else {
            alert(message);
        }
    },

    // Show Loading Indicator
    showLoading: function(show) {
        // Add loading visual feedback
        var submitBtn = document.getElementById('submitBtn');
        if (show) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Logging in...';
            submitBtn.style.opacity = '0.7';
        } else {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit';
            submitBtn.style.opacity = '1';
        }
    }
};

// Initialize the app
app.initialize();
