'use client';

import { useState } from 'react';

// Interface สำหรับข้อ 4
interface NumberData {
  numbers: number[];
  filteredIn: number[];
  filteredOut: number[];
}

// Interface สำหรับข้อ 5
interface ChristmasTree {
  treeNumber: number;
  rows: string[];
  trunk: string[];
}

// Interface สำหรับข้อ 2
interface MachineData {
  id: string;
  name: string;
  location: string;
  count: number | string;
}

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  
  // State สำหรับข้อ 4
  const [inputNumber, setInputNumber] = useState('');
  const [randomCount, setRandomCount] = useState('');
  const [filterNumber, setFilterNumber] = useState('');
  const [numberData, setNumberData] = useState<NumberData>({
    numbers: [],
    filteredIn: [],
    filteredOut: []
  });

  // State สำหรับข้อ 5
  const [treeInputNumber, setTreeInputNumber] = useState('');
  const [christmasTrees, setChristmasTrees] = useState<ChristmasTree[]>([]);

  // State สำหรับข้อ 2
  const [question2Input, setQuestion2Input] = useState('');
  const [question2Result, setQuestion2Result] = useState<string>('');
  const [machineData, setMachineData] = useState<MachineData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  // State สำหรับข้อ 6
  const [numberCount, setNumberCount] = useState('');
  const [numbers, setNumbers] = useState<number[]>([]);
  const [operators, setOperators] = useState<string[]>([]);
  const [answerButtons, setAnswerButtons] = useState<number[]>([]);
  const [correctAnswer, setCorrectAnswer] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [message, setMessage] = useState('');

  // ฟังก์ชันสำหรับข้อ 4
  const handleSubmit = () => {
    if (inputNumber.trim()) {
      const num = parseInt(inputNumber);
      if (!isNaN(num) && num >= 1 && num <= 9) {
        setNumberData({
          numbers: [num],
          filteredIn: [],
          filteredOut: []
        });
      }
    }
  };

  const generateRandomNumbers = () => {
    if (randomCount.trim()) {
      const count = parseInt(randomCount);
      if (!isNaN(count) && count > 0) {
        const randomNums: number[] = [];
        for (let i = 0; i < count; i++) {
          randomNums.push(Math.floor(Math.random() * 9) + 1);
        }
        setNumberData({
          numbers: randomNums,
          filteredIn: [],
          filteredOut: []
        });
      }
    }
  };

  const handleFilter = () => {
    if (filterNumber.trim() && numberData.numbers.length > 0) {
      const filterNum = parseInt(filterNumber);
      if (!isNaN(filterNum)) {
        const inArray = numberData.numbers.filter(num => num === filterNum);
        const outArray = numberData.numbers.filter(num => num !== filterNum);
        setNumberData({
          ...numberData,
          filteredIn: inArray,
          filteredOut: outArray
        });
      }
    }
  };

  const clearNumbers = () => {
    setNumberData({
      numbers: [],
      filteredIn: [],
      filteredOut: []
    });
    setInputNumber('');
    setRandomCount('');
    setFilterNumber('');
  };

  // ฟังก์ชันสำหรับข้อ 2
  const fetchMachineData = async () => {
    setLoading(true);
    setError('');
    
    try {
      // ดึงข้อมูลจาก 3 APIs พร้อมกัน
      const [nameResponse, locationResponse, countResponse] = await Promise.all([
        fetch('https://my-json-server.typicode.com/toponever/api-v1-test-homework/namecam'),
        fetch('https://my-json-server.typicode.com/toponever/api-v1-test-homework/locationcam'),
        fetch('https://my-json-server.typicode.com/toponever/api-v1-test-homework/countcam')
      ]);

      if (!nameResponse.ok || !locationResponse.ok || !countResponse.ok) {
        throw new Error('เกิดข้อผิดพลาดในการดึงข้อมูล');
      }

      const nameData = await nameResponse.json();
      const locationData = await locationResponse.json();
      const countData = await countResponse.json();

      // รวมข้อมูลเข้าด้วยกัน - ข้อมูลอยู่ในรูปแบบ { "data": [...] }
      const combinedData: MachineData[] = nameData.data.map((nameItem: any, index: number) => {
        const locationItem = locationData.data[index];
        const countItem = countData.data[index];
        
        return {
          id: nameItem.id || String(index + 1).padStart(6, '0'),
          name: nameItem.name || 'ไม่มีชื่อ',
          location: locationItem?.location || 'ไม่มีสถานที่',
          count: countItem?.count || 'ไม่มีจำนวน'
        };
      });

      setMachineData(combinedData);
    } catch (err) {
      setError('เกิดข้อผิดพลาดในการดึงข้อมูล: ' + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleQuestion2Submit = () => {
    fetchMachineData();
  };

  const clearQuestion2 = () => {
    setMachineData([]);
    setError('');
  };

  // ฟังก์ชันคำนวณสถิติสรุป
  const getSummaryStats = () => {
    if (machineData.length === 0) return null;

    const totalMachines = machineData.length;
    const allNames = machineData.map(m => m.name).join(' , ');
    const allLocations = machineData.map(m => m.location).join(' , ');
    
    // คำนวณจำนวนทั้งหมด (เฉพาะตัวเลข)
    const totalCount = machineData.reduce((sum, m) => {
      if (typeof m.count === 'number') {
        return sum + m.count;
      } else if (typeof m.count === 'string' && !isNaN(Number(m.count))) {
        return sum + Number(m.count);
      }
      return sum;
    }, 0);

    return {
      totalMachines,
      allNames,
      allLocations,
      totalCount
    };
  };

  // ฟังก์ชันสำหรับข้อ 5
  const generateChristmasTrees = () => {
    if (treeInputNumber.trim()) {
      const num = parseInt(treeInputNumber);
      if (!isNaN(num) && num >= 1 && num <= 10) {
        const trees: ChristmasTree[] = [];
        
        for (let treeIndex = 0; treeIndex < num; treeIndex++) {
          const rows: string[] = [];
          const trunk: string[] = [];
          
          for (let rowIndex = 1; rowIndex <= num; rowIndex++) {
            const stars = '*'.repeat(rowIndex);
            rows.push(stars);
          }
          
          for (let trunkIndex = 0; trunkIndex < num; trunkIndex++) {
            trunk.push('**');
          }
          
          trees.push({
            treeNumber: treeIndex + 1,
            rows: rows,
            trunk: trunk
          });
        }
        
        setChristmasTrees(trees);
      }
    }
  };

  const clearTrees = () => {
    setChristmasTrees([]);
    setTreeInputNumber('');
  };

  // ฟังก์ชันสำหรับข้อ 6
  const generateMathNumbers = () => {
    const count = numberCount.trim() ? parseInt(numberCount) : 5;
    if (count < 2) {
      setMessage('จำนวนตัวเลขต้องไม่น้อยกว่า 2');
      return;
    }

    const newNumbers: number[] = [];
    const newOperators: string[] = [];
    
    for (let i = 0; i < count; i++) {
      const num = Math.floor(Math.random() * 2001) - 1000; // -1000 to 1000
      newNumbers.push(num);
      
      if (i === 0) {
        newOperators.push(''); // First number has no operator
      } else {
        newOperators.push(Math.random() < 0.5 ? '+' : '-');
      }
    }

    // Calculate correct answer
    let result = newNumbers[0];
    for (let i = 1; i < newNumbers.length; i++) {
      if (newOperators[i] === '+') {
        result += newNumbers[i];
      } else {
        result -= newNumbers[i];
      }
    }

    setNumbers(newNumbers);
    setOperators(newOperators);
    setCorrectAnswer(result);
    
    // Generate answer buttons (1 correct + 8 incorrect)
    const buttons: number[] = [result];
    for (let i = 0; i < 8; i++) {
      let wrongAnswer;
      do {
        wrongAnswer = Math.floor(Math.random() * 2001) - 1000;
      } while (wrongAnswer === result || buttons.includes(wrongAnswer));
      buttons.push(wrongAnswer);
    }
    
    // Shuffle buttons
    for (let i = buttons.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [buttons[i], buttons[j]] = [buttons[j], buttons[i]];
    }
    
    setAnswerButtons(buttons);
    setSelectedAnswer(null);
    setShowResult(false);
    setMessage('');
  };

  const handleAnswerClick = (answer: number) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);
    setIsCorrect(answer === correctAnswer);
    
    if (answer === correctAnswer) {
      setMessage('🎉 คำตอบถูกต้อง!');
    } else {
      setMessage('❌ คำตอบผิด! คำตอบที่ถูกต้องคือ ' + correctAnswer);
    }
    
    // Auto generate new question after 2 seconds
    setTimeout(() => {
      generateMathNumbers();
    }, 2000);
  };

  const nextQuestion = () => {
    if (currentQuestion < 3) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const renderQuestion2 = () => {
    const summaryStats = getSummaryStats();
    
    return (
      <div className="space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">ข้อ 2: ข้อมูลเครื่องจักร</h1>
          <p className="text-lg text-gray-600 mb-6">
            ดึงข้อมูลจาก 3 APIs และแสดงผลในตาราง พร้อมสถิติสรุป
          </p>
        </div>

        {/* Control Section */}
        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleQuestion2Submit}
              disabled={loading}
              className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'กำลังโหลด...' : 'ดึงข้อมูล'}
            </button>
            <button
              onClick={clearQuestion2}
              className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Data Table */}
        {machineData.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">ID</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Location</th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">Count</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {machineData.map((machine, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">{machine.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{machine.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{machine.location}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 text-right">{machine.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Summary Statistics */}
        {summaryStats && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-orange-800 mb-4">สถิติสรุป:</h3>
            <div className="space-y-2 text-orange-700">
              <p><strong>จำนวนเครื่องทั้งหมด:</strong> {summaryStats.totalMachines}</p>
              <p><strong>ชื่อเครื่องทั้งหมด:</strong> {summaryStats.allNames}</p>
              <p><strong>สถานที่ทั้งหมด:</strong> {summaryStats.allLocations}</p>
              <p><strong>จำนวนทั้งหมด (Count):</strong> {summaryStats.totalCount}</p>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-4">วิธีใช้งาน:</h3>
          <ul className="text-blue-700 space-y-2">
            <li>• กดปุ่ม "ดึงข้อมูล" เพื่อเรียกข้อมูลจาก 3 APIs</li>
            <li>• ระบบจะดึงข้อมูลจาก namecam, locationcam, และ countcam</li>
            <li>• ข้อมูลจะถูกแสดงในตารางพร้อมสถิติสรุป</li>
            <li>• กดปุ่ม "Clear" เพื่อล้างข้อมูล</li>
          </ul>
        </div>
      </div>
    );
  };

  const renderQuestion4 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">ข้อ 4: ฟอร์มจัดการตัวเลข</h1>
        <p className="text-lg text-gray-600 mb-6">
          กรอกเลขอะไรก็ได้ 1 เลข หรือกรอกจำนวนตัวเลขที่ต้องการสุ่ม โดยการสุ่มจะไม่เกิน 1-9 
          จากนั้นให้กรอกเลขที่ต้องการ filter โดยการ filter แยกช่อง 2 ช่อง ช่องแรกแสดงเฉพาะเลขที่ไม่มีใน array 
          จากที่กรอก และ ช่องที่ 2 ให้แสดงเฉพาะเลขที่มีใน array จากที่กรอก และสามารถ clear เลขได้ 
          เมื่อกด clear เลขที่แสดงทั้งหมดจะหายไป ส่วนจำนวนจะแสดงเป็น 0
        </p>
      </div>

      {/* Input Section */}
      <div className="space-y-6 mb-8">
        {/* Manual Input */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            * Require number:
          </label>
          <div className="flex gap-4">
            <input
              type="number"
              value={inputNumber}
              onChange={(e) => setInputNumber(e.target.value)}
              placeholder="กรอกเลข 1-9"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="1"
              max="9"
            />
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Submit
            </button>
          </div>
        </div>

        {/* Random Number Generation */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            จำนวนตัวเลขที่ต้องการสุ่ม
          </label>
          <div className="flex gap-4">
            <input
              type="number"
              value={randomCount}
              onChange={(e) => setRandomCount(e.target.value)}
              placeholder="จะสุ่มเลข 0 - 9"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="1"
            />
            <button
              onClick={generateRandomNumbers}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Random number
            </button>
            <button
              onClick={clearNumbers}
              className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              clear number
            </button>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            เลขที่ต้องการ filter
          </label>
          <div className="flex gap-4">
            <input
              type="number"
              value={filterNumber}
              onChange={(e) => setFilterNumber(e.target.value)}
              placeholder="เลขที่ต้องการ filter"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="1"
              max="9"
            />
            <button
              onClick={handleFilter}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-300 mb-8" />

      {/* Results Section */}
      <div className="space-y-6">
        {/* Total Numbers */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            จำนวนเลขทั้งหมด : {numberData.numbers.length}
          </h3>
          <div className="text-2xl font-mono text-gray-700">
            {numberData.numbers.length > 0 ? numberData.numbers.join(',') : 'ไม่มีข้อมูล'}
          </div>
        </div>

        {/* Filter Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Numbers in filter */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-4">
              เลขที่มีในการ filter : {numberData.filteredIn.length}
            </h3>
            <div className="text-2xl font-mono text-green-700">
              {numberData.filteredIn.length > 0 ? numberData.filteredIn.join(',') : 'ไม่มีข้อมูล'}
            </div>
          </div>

          {/* Numbers not in filter */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-800 mb-4">
              เลขที่ไม่มีในการ filter : {numberData.filteredOut.length}
            </h3>
            <div className="text-2xl font-mono text-red-700">
              {numberData.filteredOut.length > 0 ? numberData.filteredOut.join(',') : 'ไม่มีข้อมูล'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderQuestion5 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">EX 5: สร้างต้นคริสต์มาส</h1>
        <p className="text-lg text-gray-600 mb-6">
          ป้อนตัวเลข 1-10 จากนั้นกดปุ่ม Submit โดยจะต้องสร้างพุ่มต้นคริสต์มาสตามจำนวนเลขที่ป้อนเข้ามา 
          และในแต่ละพุ่มจะมีแถวตามเลขที่ป้อนเข้ามา และแต่ละแถวจะมีความยาวตามเลขที่ป้อนโดยเริ่มนับจาก 1 
          เช่นป้อนเลข 8 จะสร้างพุ่มต้นคริสต์มาส 8 พุ่ม โดยแต่ละพุ่มจะมี 8 แถว ความยาวแต่ละแถวจะนับจาก 1 ไปจนถึง 8 
          จากนั้นจะไปสร้างลำต้นต่อ โดยความสูงของลำต้นคริสต์มาส จะสูงตามเลขที่ป้อนเข้ามา เช่น ป้อน 8 ลำต้นจะต้องสูง 8 แถว 
          โดยแต่ละแถวของลำต้นจะใช้แค่ 2 ดอกจันทร์ ( ** ) จากนั้นให้เขียนลำดับของแต่ละพุ่ม และใน 1 พุ่มต้องบอกลำดับของแต่ละแถว และบอกลำดับของต้นด้วย
        </p>
      </div>

      {/* Input Section */}
      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          กรอกตัวเลข 1-10:
        </label>
        <div className="flex gap-4">
          <input
            type="number"
            value={treeInputNumber}
            onChange={(e) => setTreeInputNumber(e.target.value)}
            placeholder="1-10"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            min="1"
            max="10"
          />
          <button
            onClick={generateChristmasTrees}
            className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            Submit
          </button>
          <button
            onClick={clearTrees}
            className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Christmas Trees Display */}
      {christmasTrees.length > 0 && (
        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
            ต้นคริสต์มาสที่สร้างขึ้น ({christmasTrees.length} ต้น)
          </h2>
          
          {/* Display Trees in Sequence */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8">
            <div className="font-mono text-lg leading-tight">
              {/* Display all tree rows first */}
              {christmasTrees.map((tree, treeIndex) => (
                <div key={`tree-${tree.treeNumber}`}>
                  {/* Tree rows */}
                  {tree.rows.map((row, rowIndex) => {
                    // Calculate padding to center the asterisks
                    const maxLength = tree.rows[tree.rows.length - 1].length;
                    const currentLength = row.length;
                    const paddingLeft = Math.floor((maxLength - currentLength) / 2);
                    const paddingRight = maxLength - currentLength - paddingLeft;
                    
                    return (
                      <div key={rowIndex} className="flex items-center justify-between mb-1">
                        <div className="flex-1 flex justify-center">
                          <span className="font-mono">
                            {' '.repeat(paddingLeft)}{row}{' '.repeat(paddingRight)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {/* Row number label */}
                          <span className="px-2 py-1 bg-red-500 text-white text-sm font-bold rounded">
                            {rowIndex + 1}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
              
              {/* Display trunk rows (only once) */}
              {christmasTrees.length > 0 && (
                <div>
                  {christmasTrees[0].trunk.map((trunkRow, trunkIndex) => (
                    <div key={trunkIndex} className="flex items-center justify-between mb-1">
                      <span className="flex-1 text-center text-yellow-700">
                        {trunkRow}
                      </span>
                      <div className="flex items-center space-x-2">
                        {/* Trunk row number label */}
                        <span className="px-2 py-1 bg-red-500 text-white text-sm font-bold rounded">
                          {trunkIndex + 1}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">สรุปผลลัพธ์:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white p-3 rounded border">
                <strong>จำนวนต้นคริสต์มาส:</strong> {christmasTrees.length} ต้น
              </div>
              <div className="bg-white p-3 rounded border">
                <strong>จำนวนแถวต่อต้น:</strong> {christmasTrees.length > 0 ? christmasTrees[0].rows.length : 0} แถว
              </div>
              <div className="bg-white p-3 rounded border">
                <strong>ความสูงลำต้น:</strong> {christmasTrees.length > 0 ? christmasTrees[0].trunk.length : 0} แถว
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderQuestion6 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">ข้อ 6: เกมคำนวณตัวเลขสุ่ม</h1>
        <p className="text-lg text-gray-600 mb-6">
          กรอกจำนวนตัวเลขที่ต้องการสุ่ม (ขั้นต่ำ 2 หลัก) หากไม่กรอกจะใช้ค่าเริ่มต้นเป็น 5 
          ระบบจะสุ่มตัวเลขระหว่าง -1000 ถึง 1000 พร้อมเครื่องหมาย + หรือ - 
          จากนั้นเลือกคำตอบที่ถูกต้องจากปุ่ม 9 ปุ่ม เมื่อตอบเสร็จจะสุ่มใหม่ทุกครั้ง
        </p>
      </div>

      {/* Input Section */}
      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Number random min 2:
        </label>
        <div className="flex gap-4">
          <input
            type="number"
            value={numberCount}
            onChange={(e) => setNumberCount(e.target.value)}
            placeholder="กรอกจำนวนตัวเลข (default: 5)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            min="2"
          />
          <button
            onClick={generateMathNumbers}
            className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div className={`p-4 rounded-lg text-center font-semibold ${
          isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {message}
        </div>
      )}

      {/* Math Expression */}
      {numbers.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">คำนวณผลลัพธ์:</h3>
          <div className="flex items-center justify-center flex-wrap gap-2 text-xl font-mono">
            {numbers.map((num, index) => (
              <div key={index} className="flex items-center">
                {index > 0 && (
                  <span className="text-red-600 font-bold mx-2">
                    {operators[index]}
                  </span>
                )}
                <span className="bg-green-100 px-3 py-1 rounded border">
                  {num}
                </span>
              </div>
            ))}
            <span className="text-gray-600 font-bold mx-2">= ?</span>
          </div>
        </div>
      )}

      {/* Answer Buttons */}
      {answerButtons.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">เลือกคำตอบ:</h3>
          <div className="grid grid-cols-3 gap-4">
            {answerButtons.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswerClick(answer)}
                disabled={showResult}
                className={`p-4 text-lg font-bold rounded-lg border-2 transition-all duration-200 ${
                  showResult
                    ? answer === correctAnswer
                      ? 'bg-green-500 text-white border-green-600'
                      : selectedAnswer === answer
                      ? 'bg-red-500 text-white border-red-600'
                      : 'bg-gray-200 text-gray-500 border-gray-300'
                    : 'bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200 hover:border-gray-400'
                }`}
              >
                {answer}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-4">วิธีเล่น:</h3>
        <ul className="text-blue-700 space-y-2">
          <li>• กรอกจำนวนตัวเลขที่ต้องการสุ่ม (ขั้นต่ำ 2 หลัก)</li>
          <li>• หากไม่กรอกจะใช้ค่าเริ่มต้นเป็น 5</li>
          <li>• ระบบจะสุ่มตัวเลขระหว่าง -1000 ถึง 1000</li>
          <li>• เครื่องหมาย + หรือ - จะถูกสุ่มสำหรับแต่ละตัวเลข</li>
          <li>• เลือกคำตอบที่ถูกต้องจากปุ่ม 9 ปุ่ม</li>
          <li>• เมื่อตอบเสร็จจะสุ่มใหม่ทุกครั้ง</li>
        </ul>
      </div>
    </div>
  );

  const questions = [
    { id: 2, title: "ข้อ 2", component: renderQuestion2 },
    { id: 4, title: "ข้อ 4", component: renderQuestion4 },
    { id: 5, title: "ข้อ 5", component: renderQuestion5 },
    { id: 6, title: "ข้อ 6", component: renderQuestion6 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Navigation */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">แบบฝึกหัดข้อสอบ</h1>
            <p className="text-xl text-gray-600 mb-6">ข้อ 2, 4, 5, และ 6</p>
            <div className="flex justify-center space-x-4 mb-6">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                    index === currentQuestion
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {questions[index].id}
                </div>
              ))}
            </div>
            
            {/* Navigation Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  currentQuestion === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-500 text-white hover:bg-gray-600'
                }`}
              >
                ← ก่อนหน้า
              </button>
              
              <button
                onClick={nextQuestion}
                disabled={currentQuestion === questions.length - 1}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  currentQuestion === questions.length - 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                ถัดไป →
              </button>
            </div>
          </div>

          {/* Question Content */}
          <div className="border-t pt-8">
            {questions[currentQuestion].component()}
          </div>
        </div>
      </div>
    </div>
  );
}
