# HKH - Flask REST API

## Overview

HKH is a Flask-based REST API project.

## Development Setup

To clone the repository:

`git clone https://github.com/NYUTandonStudent/HKH.git`

## Running Locally with MongoDB

The API server stores its data in MongoDB. By default it uses a local
one at `mongodb://localhost:27017` (set `MONGO_URI` to use another).

1. Start MongoDB, for example in Docker:

   ```
   docker run -d --name mongodb -p 27017:27017 mongo
   ```

   (Next time, just `docker start mongodb`.)

2. Load the states (optional; replaces the `USStates` collection):

   ```
   bin/load_states.sh
   ```

3. Start the API server on port 8000 (it exits with a hint if
   MongoDB is not reachable):

   ```
   ./local.sh
   ```

4. Check which database the server is using and that it is up:

   ```
   curl http://127.0.0.1:8000/dbinfo
   ```

   This returns 200 if the database is up, 503 if it is down.

Tests use a separate database, `test_geodata2026`, so they never touch
your data.

## Running with MongoDB in the Cloud

The server can use our MongoDB Atlas cluster instead of a local
MongoDB. Set these in your environment (never commit their values):

| Variable        | What it is                                               |
|-----------------|----------------------------------------------------------|
| `CLOUD_MONGO`   | `1` to use the cloud (default `0`: local)                |
| `MONGO_USER_NM` | the Atlas **database** user name (not your Atlas login)  |
| `MONGO_PASSWD`  | that user's password                                     |
| `MONGO_HOST`    | just the host, like `cluster0.abcde.mongodb.net`         |

`MONGO_HOST` must be the host only, not a whole `mongodb+srv://...`
connection string; `data/db_connect.py` refuses one, so a password
never ends up in a log.

1. Set the variables, for example:

   ```
   export CLOUD_MONGO=1
   export MONGO_USER_NM=<user>
   export MONGO_PASSWD=<password>
   export MONGO_HOST=<host>
   ```

2. Start the server and check it is using the cloud:

   ```
   ./local.sh
   curl http://127.0.0.1:8000/dbinfo
   ```

   `location` should be `cloud` and `up` should be `true`. If it is
   not up, check that your IP address is allowed under Network Access
   in Atlas.

3. To load data into the cloud (this replaces the collections the
   live API uses, so the scripts ask first):

   ```
   bin/load_states.sh
   bin/load_counties.sh
   ```

On PythonAnywhere these variables are set in the WSGI file instead;
see `pythonanywhere_wsgi.py`.

## Production Build

To build the project for production:

```
make prod
```

## Running Tests

To run the automated test suite locally:

```
make all_tests
```

## CI/CD

The workflow configuration is located at `.github/workflows/main.yml`.

The GitHub Actions workflow runs on the `master` branch.

Live API: https://hkh4513.pythonanywhere.com
