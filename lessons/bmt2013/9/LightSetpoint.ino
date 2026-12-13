// Arduino UNO R4 Minima | Analogue setpoint
// 5V -- LDR -- A1 -- 10 kOhm -- GND
// Measure A0 relative to GND using a high-impedance voltmeter.
void setup() {
  Serial.begin(9600);
  analogReadResolution(10);
  analogWriteResolution(12);
}

void loop() {
  int raw = analogRead(A1);
  long dark = 1023L - raw;
  int dac = (dark * 4095L + 511L) / 1023L;
  analogWrite(A0, dac);
  Serial.print(raw);
  Serial.print(',');
  Serial.println(dac);
  delay(100);
}
