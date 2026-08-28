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

        data.data.forEach((match)=> {
            console.log(match.matchStarted)
            console.log(match.matchEnded)
            console.log(match.teams)
          
        if(match.matchStarted==true && match.matchEnded==false){
            console.log("Live")
            match.teamInfo.forEach((team) =>{
                console.log(team.name)
                console.log(team.shortname)
                console.log(team.img)
            })
            match.score.forEach((scoreItem) => {
            console.log(scoreItem.r)
            console.log(scoreItem.w)
            console.log(scoreItem.o)
        });
        let team_name_1 = document.getElementById("team-name-1")
        team_name_1.textContent = team.name
        
            
        }
        else if(match.matchStarted == false){
            console.log("Upcoming")
        }
        else if(match.matchEnded == true){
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