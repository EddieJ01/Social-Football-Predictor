## User profiles

### Profile page
- [ ] username
- [x] Current points
- [ ] Global position
- [ ] National position
- [ ] Joined Leagues
- [x] Predictions made 
- [x] Prediction accuracy stats

## Fixtures Page: 
- [ ] Upcoming Fixtures
- [ ] Finished Fixtures
- [ ] Filters for date, team etc

- [ ] Show home team
- [ ] away team
- [ ] kickoff time
- [ ] Score

### Predictions page: 
- [ ] Can only predict before game ko
- [x] able to edit prediction before ko
- [x] Prevent duplicate predictions

### Predictions history page
- [ ] Show list of all past predicitons
- [ ] Stats summayr

## League/Group page
- [ ] League info (number of members, date created, name etc)
- [ ] Joined members
- [ ] leaderboard
- [ ] recent activity
- [ ] Social feed

### Leaderboard
- [ ] Rank, user, points, correct scores, correct outcomes, Accuracy %, Predictions made
- [ ] global, national, league
- [ ] sorting

### Profile statistics component
- [ ] Total Predictions
- [ ] correct predictions 
- [ ] correct scores
- [ ] accuracy
- [ ] Avg points per game
- [ ] longest streak
- [ ] current streak 
- [ ] best week
- [ ] worst week
- [ ] best team

### League stats: 
- [ ] Top predictor 
- [ ] highest scoring week
- [ ] most active member

### Global stats: 
- [ ] Most predicted match
- [ ] most common predictions
- [ ] avg accuracy per week
  
### League table component
- [ ] Show real league table
- [ ] Show predicted real league table side by side 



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