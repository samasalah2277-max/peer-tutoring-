Peer Tutoring & Study Group Matcher

Epic 1: User Management

US01 – Student Registration

As a student, I want to create an account so that I can access the platform.

acceptance criteria:
Given I am on the registration page, when I enter a valid name, email and password, then my account is created
Given I use an email that is already registered, then I see an error message
Given I leave a required field empty, then I see which field is missing

US02 – Student Login

As a student, I want to log in securely so that I can access my personal account.

acceptance criteria:
Given I have an account, when I enter the correct email and password, then I am logged in
Given I enter a wrong password, then I see an error and I am not logged in
Given I am logged in, when I click log out, then I return to the login page

US03 – Academic Profile

As a student, I want to create an academic profile so that tutors can understand my learning needs.

acceptance criteria:
Given I am logged in, when I enter my courses and the help I need, then my profile is saved
Given I edit my profile, then the new details are shown the next time I open it
Given I leave the course field empty, then I see an error message
Epic 2: Tutor Matching

US04 – Search Tutors

As a student, I want to search for tutors by subject so that I can find suitable academic help.

acceptance criteria:
Given tutors exist for a course, when I search by that course, then I see only tutors who teach it
Given no tutor teaches the course, then I see "no tutors found"
Given I search, then each result shows the tutor's name and courses

US05 – Filter Tutors

As a student, I want to filter tutors by availability so that I can find a convenient time.
acceptance criteria:
Given I am viewing tutors, when I filter by availability, then I see only tutors with free slots
Given I filter by a day, then I see only slots on that day
Given I clear the filter, then all tutors are shown again

US06 – View Tutor Profiles

As a student, I want to view tutor profiles so that I can choose the right tutor.

acceptance criteria:
Given I select a tutor, then I see her courses, free slots and average rating
Given a tutor has no ratings yet, then I see "no ratings yet"
Given I am on a tutor's profile, then I can go straight to booking a session

Epic 3: Tutoring Sessions

US07 – Request Tutoring Session

As a student, I want to request a tutoring session so that I can receive academic support.

acceptance criteria:
Given I choose a tutor's free slot, when I pick 30 or 60 minutes and send the request, then the request is saved as "pending"
Given the slot is already booked, then I cannot request it and I see a message
Given I request a session, then I see it in my sessions list

US08 – Manage Session Requests

As a tutor, I want to accept or reject session requests so that I can manage my schedule.

acceptance criteria:
Given I have a pending request, when I accept it, then the session becomes "booked" and the learner is told
Given I reject a request, then the slot becomes free again
Given I accept a request, then I cannot be booked at the same time by someone else

Epic 4: Study Groups

US09 – Create Study Group

As a student, I want to create a study group so that I can study with other students.

acceptance criteria:
Given I am logged in, when I enter a group name, course and maximum size, then the group is created
Given I create a group, then I am listed as its first member
Given I leave the group name empty, then I see an error message

US10 – Join Study Groups

As a student, I want to search and join study groups so that I can collaborate with others.

acceptance criteria:
Given study groups exist, when I search by course, then I see the matching groups
Given a group has free places, when I click join, then I become a member
Given a group is full, then I cannot join and I see "group full"

US11 – Group Communication

As a group member, I want to communicate with other members so that we can discuss subjects.

acceptance criteria:
Given I am a group member, when I send a message, then all members can see it
Given I am not a member, then I cannot see the group's messages
Given I send an empty message, then it is not posted
Epic 5: Feedback

US12 – Rate Tutors

As a student, I want to rate a tutor after a session so that other students can evaluate their experience.

acceptance criteria:
Given my session has ended, when I give 1 to 5 stars, then my rating is saved
Given my session has not ended yet, then I cannot rate it
Given a tutor has ratings, then her average rating is updated

US13- Tutor sees her average rating 
As a tutor, I want to see my average rating, so that I know how I'm doing.

Acceptance criteria:
- Given I have rated sessions, when I open my profile, then I see my average rating
- Given I have no ratings, then I see "no ratings yet"


US14-Tutor removes a course or slot 
As a tutor, I want to remove a course or a free slot, so that my profile stays accurate.

Acceptance criteria:
- Given I have a course listed, when I remove it, then learners no longer see me for it
- Given I remove a free slot, then it no longer appears as bookable


US15- Coordinator overview (5 points)
As a coordinator, I want an overview of sessions, no-shows and ratings, so that I can follow the programme.

Acceptance criteria:
- Given there are sessions, when I open the overview, then I see the total, completed and no-show counts
- Then I see each tutor with her average rating
