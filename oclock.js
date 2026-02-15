    const canvas = document.getElementById('canvas')
    const ctx = canvas.getContext('2d')
    let r = canvas.height / 2
    ctx.translate(r,r)
    r = 0.9 * r

    setInterval(() => {
        drawClock()
        calcTime()
    },1000)

    function drawClock() {
        const grad = ctx.createRadialGradient(0, 0, r * 0.95, 0, 0, r * 1.05)
        grad.addColorStop(0, '#333')
        grad.addColorStop(0.5, '#fff')
        grad.addColorStop(1, '#333')

        ctx.beginPath()
        ctx.arc(0, 0, r, 0, 2 * Math.PI)
        ctx.fillStyle = '#fff'
        ctx.fill()
        ctx.strokeStyle = grad
        ctx.lineWidth = r * 0.1
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(0, 0, r * 0.1, 0, 2 * Math.PI)
        ctx.fillStyle = '#333'
        ctx.fill()

        ctx.font = r * 0.15 + 'px arial'
        ctx.textBaseline = "middle"
        ctx.textAlign = 'center'
        for (let n = 1; n <= 12; n++) {
            let ang = n * Math.PI / 6
            ctx.rotate(ang)
            ctx.translate(0, -r * 0.85)
            ctx.rotate(-ang)
            ctx.fillText(n, 0, 0)
            ctx.rotate(ang)
            ctx.translate(0, r * 0.85)
            ctx.rotate(-ang)        
        }

    }
    function calcTime() {
        const now =new Date()
        let hour = now.getHours()
        let minute = now.getMinutes()
        let second = now.getSeconds()

        hour = hour % 12
        hour = (hour * Math.PI / 6) + (minute * Math.PI / (6 * 60)) + (second * Math.PI / (360 * 60))
        drawTime(hour, r * 0.5, r * 0.07)
        
        minute = (minute * Math.PI / 30) + (second * Math.PI / (30 * 60))
        drawTime(minute, r * 0.8, r * 0.02)

        second = second * Math.PI / 30
        drawTime(second, r * 0.9, r * 0.02)

    }

    function drawTime(ang, length, width) {
        ctx.beginPath()
        ctx.lineWidth = width
        ctx.lineCap = 'round'
        ctx.moveTo(0, 0)
        ctx.rotate(ang)
        ctx.lineTo(0, -length)
        ctx.stroke()
        ctx.rotate(-ang)
    }

