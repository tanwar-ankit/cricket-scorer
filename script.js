async function cricket_scorer() {

    try {
        const response = await fetch("https://api.cricapi.com/v1/currentMatches?apikey=4e9c8261-941e-4155-afe4-142e9f0a135a&offset=0")
        if (!response.ok) {
            throw new Error("invalid match searched ")
        }
        const data = await response.json()
        console.log(data)
        console.log(response.ok)
        console.log(response.status)

        data.data.forEach((match) => {

            if (match.matchStarted == true && match.matchEnded == false) {
                console.log("Live")
                let live_match_card = document.getElementById("live-match-card")
                let new_match = document.createElement("div")
                match.teamInfo.forEach((team, index) => {

                    if (index === 0) {


                        let team1 = document.createElement("p")
                        team1.textContent = team.name
                        new_match.appendChild(team1)

                        let image1 = document.createElement("img")
                        image1.src = team.img
                        new_match.appendChild(image1)


                    }

                    else if (index === 1) {


                        let team2 = document.createElement("p")
                        team2.textContent = team.name
                        new_match.appendChild(team2)

                        let image2 = document.createElement("img")
                        image2.src = team.img
                        new_match.appendChild(image2)

                    }

                })
                match.score.forEach((scoreItem) => {

                        let matchingTeam = match.teamInfo.find(team =>
                            scoreItem.inning.includes(team.name)
                        )

                        if (matchingTeam) {

                            let run = document.createElement("p")
                            run.textContent = scoreItem.r + "/" + scoreItem.w
                            new_match.appendChild(run)

                            let overs = document.createElement("p")
                            overs.textContent = scoreItem.o
                            new_match.appendChild(overs)

                        }

                    });
                    live_match_card.appendChild(new_match)



                }
            else if (match.matchStarted == false) {
                    console.log("Upcoming")
                }
                else if (match.matchEnded == true) {
                    console.log("Completed")
                }


            });
        // console.log(data.data[0].date)
        // console.log(data.data[0].teams)
        // console.log(data.data[0].matchType)

        // console.log(data.data[0].teamInfo[0].name)
        // console.log(data.data[0].teamInfo[0].shortname)
        // console.log(data.data[0].teamInfo[0].img)

        // console.log(data.data[0].teamInfo[1].name)
        // console.log(data.data[0].teamInfo[1].shortname)
        // console.log(data.data[0].teamInfo[1].img)



    }
    catch (error) {
        console.log(error)
    }
}
cricket_scorer();