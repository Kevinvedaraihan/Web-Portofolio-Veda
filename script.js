document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("formDaftar").addEventListener("submit", function(e) {
        e.preventDefault();
        
        const nama = document.getElementById("nama-depan").value;
        const alamat = document.getElementById("story").value;
        const tel = document.getElementById("tel").value;
        const email = document.getElementById("email").value;

        const jk = document.querySelector('input[name="jk"]:checked');
        const jenisKelamin = jk ? jk.parentElement.innerText : "-";

        const hobi = [];
        document.querySelectorAll('input[name="hobi"]:checked').forEach(item => {
            hobi.push(item.parentElement.innerText);
        });

        alert("DATA BERHASIL DIKIRIM!");

        document.getElementById("hasil").innerHTML = `
            <div style="
                background:white;
                margin:40px auto;
                padding:30px;
                max-width:800px;
                border-radius:20px;
                box-shadow:0 15px 30px rgba(0,0,0,0.15);
                font-size:18px;
                line-height:1.6;
            ">
            <h2 style="font-size:28px; margin-bottom:20px;">Data Kamu</h2>

                <p><b>Nama:</b> ${nama}</p>
                <p><b>Alamat:</b> ${alamat}</p>
                <p><b>No HP:</b> ${tel}</p>
                <p><b>Email:</b> ${email}</p>
                <p><b>Password:</b> *****</p>
                <p><b>Jenis Kelamin:</b> ${jenisKelamin}</p>
                <p><b>Hobi:</b> ${hobi.join(", ")}</p>
            </div>
        `;

        document.getElementById("formDaftar").reset();
    });
});