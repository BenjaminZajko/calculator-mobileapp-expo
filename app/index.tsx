import { useState } from "react"
import { Text, TouchableOpacity, View } from "react-native"

export default function Index() {
  const [vyraz, setVyraz] = useState("")

  const stlacTlacitko = (hodnota: string) => {
    setVyraz(vyraz + hodnota)
  }

  const vypocitaj = () => {
    try {
      setVyraz(String(eval(vyraz)))
    } catch {
      setVyraz("Chyba")
    }
  }

  const vymaz = () => setVyraz("")
  const vymazPosledny = () => setVyraz(vyraz.slice(0, -1))

  const tlacidla = [
    "C", "⌫", "(", ")",
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "x²", "+",
    "√", "=",
  ]

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "flex-end" }}>
      <Text style={{ fontSize: 40, textAlign: "right", marginBottom: 20 }}>
        {vyraz || "0"}
      </Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {tlacidla.map((t) => (
          <TouchableOpacity
            key={t}
            onPress={() => {
              if (t === "C") vymaz()
              else if (t === "⌫") vymazPosledny()
              else if (t === "=") vypocitaj()
              else if (t === "x²") setVyraz(String(Math.pow(parseFloat(vyraz), 2)))
              else if (t === "√") setVyraz(String(Math.sqrt(parseFloat(vyraz))))
              else stlacTlacitko(t)
            }}
            style={{
              width: "25%",
              padding: 20,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#ccc",
            }}
          >
            <Text style={{ fontSize: 24 }}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  )
}