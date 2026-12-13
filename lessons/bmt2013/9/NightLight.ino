// Arduino UNO R3 | Automatic night light
// 5V -- LDR -- A1 -- 10 kOhm -- GND
// D9 -- 330 ohm -- red LED anode, cathode to GND
void setup() {
  Serial.begin(9600);
  pinMode(9, OUTPUT);
}

void loop() {
  int raw = analogRead(A1);
  long dark = 1023L - raw;
  int pwm = (dark * 255L + 511L) / 1023L;
  analogWrite(9, pwm);
  Serial.print(raw);
  Serial.print(',');
  Serial.println(pwm);
  delay(100);
}
