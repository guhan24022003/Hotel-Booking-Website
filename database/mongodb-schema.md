# MongoDB Structure

Database: `guhan_hotel_booking`

## users
- name
- email
- phone
- passwordHash
- createdAt

## hotels
- name
- city
- address
- description
- rating
- facilities
- images
- createdAt

## rooms
- hotelId
- roomType
- price
- capacity
- available
- facilities

## bookings
- userId
- hotelId
- roomId
- checkIn
- checkOut
- guests
- amount
- status
- createdAt

## reviews
- userId
- hotelId
- rating
- comment
- createdAt
