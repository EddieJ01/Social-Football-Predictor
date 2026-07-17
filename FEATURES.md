## User profiles

### Profile page
- [x] username
- [x] Current points
- [x ] Global position
- [x] National position
- [X] Joined Leagues
- [x] Predictions made 
- [x] Prediction accuracy stats

## Fixtures Page: 
- [ ] Upcoming Fixtures
- [ ] Finished Fixtures
- [ ] Filters for date, team etc

- [x] Show home team
- [x] away team
- [x] kickoff time
- [x] Score

### Predictions page: 
- [x] Can only predict before game ko
- [x] able to edit prediction before ko
- [x] Prevent duplicate predictions

### Predictions history page
- [ ] Show list of all past predicitons
- [x] Stats summayr

## League/Group page
- [x] League info (number of members, date created, name etc)
- [x] Joined members
- [x] leaderboard
- [ ] recent activity
- [ ] Social feed

### League stats: 
- [ ] Top predictor 
- [ ] highest scoring week
- [ ] most active member
### Leaderboard
- [x] Rank, user, points, correct scores, correct outcomes, Accuracy %, Predictions made
- [x] global, national, league
- [ ] sorting
- [ ] Each group could have a leaderboard rank (based on avg predition of that group)

### Profile statistics component
- [x] Total Predictions
- [x] correct predictions 
- [x] correct scores
- [x] accuracy
- [x] Avg points per game
- [x] longest streak
- [x] current streak 
- [x] best week
- [x] worst week
- [x] best team


### Global stats: 
- [ ] Most predicted match
- [ ] most common predictions
- [ ] avg accuracy per week
  
### League table component
- [x] Show real league table
- [x] Show predicted real league table side by side 



## League settings
- [ ] Owner only
- [ ] Rename
- [ ] Description
- [ ] Gen new invite code
- [ ] Delete league
- [ ] remove members
- [ ] transfer ownership


## Api endpoints to add

PATCH predictions/{id}

POST /groups
GET /groups
GET /groups/{id}
POST /groups/{id}/join (add new member)
DELETE /groups/{id}/leave (member leaves)
PUT /groups/{id}/invite_code

GET /groups/{id}/leaderboard
GET /leaderboard/global
GET /leaderboard/national

GET /stats/me
GET /stats/group/{id}


## Future
- [ ] Chat system for leagues
- [ ] comments on fixtures
- [ ] real time leaderboard updates
- [ ] trophies and badges
- [ ] achievements
- [ ] weekly challenges
- [ ] 