FROM nginx:alpine

# The app page becomes the home page of the web server
COPY src/study-buddies.html /usr/share/nginx/html/index.html

# The tested rule files the page loads
COPY src/booking.js src/cancellation.js src/search.js src/profile.js /usr/share/nginx/html/

EXPOSE 80
