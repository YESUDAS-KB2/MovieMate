from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

movies = []
watch_parties = []

@app.route("/movies", methods=["GET"])
def get_movies():
    return jsonify(movies)

@app.route("/movies", methods=["POST"])
def add_movie():
    data = request.json
    data["id"] = len(movies) + 1
    movies.append(data)
    return jsonify({"message": "Movie added"}), 201

@app.route("/movies/<int:id>", methods=["PUT"])
def update_movie(id):
    data = request.json
    for m in movies:
        if m["id"] == id:
            m.update(data)
            return jsonify({"message": "Movie updated"})
    return jsonify({"error": "Movie not found"}), 404

@app.route("/movies/<int:id>", methods=["DELETE"])
def delete_movie(id):
    global movies
    movies = [m for m in movies if m["id"] != id]
    return jsonify({"message": "Movie deleted"})

@app.route("/watchparty", methods=["POST"])
def watch_party():
    data = request.json  # { movieTitle: "", friends: [{name, availableHours:[9,10,...]}] }
    friends = data.get("friends", [])
    movie_title = data.get("movieTitle", "")
    if not friends or not movie_title:
        return jsonify({"error": "Movie title and friends required"}), 400

    # Find common hours across all friends
    common_hours = set(friends[0]["availableHours"])
    for f in friends[1:]:
        common_hours = common_hours.intersection(set(f["availableHours"]))

    if common_hours:
        best_hour = min(common_hours)  # earliest common hour
        return jsonify({
            "movie": movie_title,
            
            "suggestedHour": best_hour,
            "commonHours": sorted(list(common_hours))
        })
    else:
        return jsonify({"message": "No common available hours found"}), 200


if __name__ == "__main__":
    app.run(debug=True)
