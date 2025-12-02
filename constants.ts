import { ServiceCategory } from './types';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'proactive',
    title: 'Proactive Security',
    description: 'การรักษาความปลอดภัยเชิงรุก ทดสอบและจำลองสถานการณ์จริง',
    items: [
      {
        title: 'Red Teaming',
        description: 'การจำลองการโจมตีแบบครบวงจรเพื่อตรวจสอบการควบคุมความปลอดภัยของคุณ เสมือนถูกโจมตีจริงจากแฮกเกอร์',
        iconName: 'Sword'
      },
      {
        title: 'Telecom Security',
        description: 'การรักษาความปลอดภัยของโครงสร้างพื้นฐานการสื่อสารผ่านการทดสอบเชิงลึก เพื่อป้องกันการดักจับข้อมูล',
        iconName: 'RadioTower'
      },
      {
        title: 'Device Testing',
        description: 'วิธีทดสอบฮาร์ดแวร์แบบองค์รวมโดยอาศัยการสร้างแบบจำลองภัยคุกคามที่แม่นยำ สำหรับอุปกรณ์ IoT และ Embedded',
        iconName: 'Cpu'
      }
    ]
  },
  {
    id: 'preventive',
    title: 'Preventive Engineering',
    description: 'วิศวกรรมเชิงป้องกันเพื่อสร้างระบบที่แข็งแกร่งตั้งแต่รากฐาน',
    items: [
      {
        title: 'Software Assurance',
        description: 'การตรวจสอบที่คำนึงถึงผู้โจมตีด้วยการ Code Review, Fuzzing และ CI Testing เพื่อตรวจจับปัญหาในระยะเริ่มต้น',
        iconName: 'Code'
      },
      {
        title: 'Incident Response',
        description: 'พร้อมให้บริการตลอด 24/7 เพื่อจัดการกับวิกฤตการแฮ็กที่รุนแรงและช่วยกู้คืนระบบของคุณให้กลับมาทำงานได้ปกติ',
        iconName: 'Siren'
      },
      {
        title: 'Vulnerability Prioritization',
        description: 'เปลี่ยนข้อมูลความเสี่ยงมหาศาลให้เป็นแผนงานที่มีลำดับความสำคัญชัดเจน เพื่อให้ทีมงานโฟกัสจุดที่สำคัญที่สุด',
        iconName: 'ListFilter'
      }
    ]
  },
  {
    id: 'advisory',
    title: 'Strategic Advisory',
    description: 'คำแนะนำเชิงกลยุทธ์เพื่อยกระดับความปลอดภัยองค์กร',
    items: [
      {
        title: 'Security Strategy',
        description: 'คำแนะนำระดับสูงในการสร้างโปรแกรมรักษาความปลอดภัยที่แข็งแกร่ง สอดคล้องกับเป้าหมายทางธุรกิจ',
        iconName: 'TrendingUp'
      },
      {
        title: 'Team Development',
        description: 'พัฒนาศักยภาพทีมงานภายในของคุณผ่านการฝึกอบรมและการถ่ายทอดความรู้จากผู้เชี่ยวชาญ',
        iconName: 'Users'
      },
      {
        title: 'Crisis Management',
        description: 'เตรียมความพร้อมและจัดการเหตุการณ์วิกฤตด้วยความมั่นใจ ชัดเจน และเป็นระบบ',
        iconName: 'ShieldCheck'
      }
    ]
  }
];