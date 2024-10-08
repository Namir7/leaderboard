# Changelog

## [0.0.4] - 2022-11-25

### Added
- Add top wins for last day counters
- Add route to get top wins

## [0.0.5] - 2022-12-15

### Added
- type check for rabbit message for top wins

### Changed
- some refactorings
- 3 run modes, see readme.md

## [0.1.0] - 2023-03-31
- Fix "Top win in last 24 hours"

## [0.2.0] - 2023-05-01
- Add win aggregates by (user, currency, time interval)

## [0.2.1] - 2023-08-30
- Removed env GAMES_HOST and WINNERS_QUEUE
- Added fanout

## [0.3.0] - 2023-09-07
- Fixed reading data in old format
- Removed some private data from notifications
 
## [0.3.0] - 2023-09-07
- Fix Winner schema

## [0.4.0]
- Added pipeline stage, deploy script

## [0.5.0] - 2024-10-04 (branch 41450e3a)
- Use redis as storage
- Refactor rabbitmq. Change fanout to direct exchange and queues.
- Incompatible version. Need update: scs, notify, users, games, bonus, money-io, fdw.
