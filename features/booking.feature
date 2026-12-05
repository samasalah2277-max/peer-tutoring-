Feature: Prevent double booking
  As a tutor, I want the system to stop double bookings,
  so that two learners never get the same time.

  Background:
    Given tutor 1 is booked at "10:00" for 30 minutes

  Scenario: Booking the same time is rejected
    When a learner requests tutor 1 at "10:00" for 30 minutes
    Then the booking is rejected with "already booked"

  Scenario: Booking that overlaps part of a session is rejected
    When a learner requests tutor 1 at "10:15" for 30 minutes
    Then the booking is rejected with "already booked"

  Scenario: Booking right after an existing session is accepted
    When a learner requests tutor 1 at "10:30" for 30 minutes
    Then the booking is accepted

  Scenario: A different tutor is free at the same time
    When a learner requests tutor 2 at "10:00" for 30 minutes
    Then the booking is accepted
