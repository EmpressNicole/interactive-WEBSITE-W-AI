import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Brain, Heart, Leaf, HandHeart, Zap, Sparkles, 
  Wind, Mountain, Flame, Waves, Plus, ArrowRight,
  Stethoscope, Eye, Flower, Massage, Music, Crown,
  Sun, Moon, Star, Coffee, Gem, Settings
} from 'lucide-react';

const ComprehensiveHealing = ({ theme = 'light' }) => {
  const [selectedCategory, setSelectedCategory] = useState('overview');
  const [selectedModality, setSelectedModality] = useState(null);

  const healingCategories = [
    {
      id: 'whole-systems',
      name: 'Whole Medical Systems',
      icon: <Stethoscope className="h-6 w-6" />,
      color: 'from-blue-500 to-cyan-600',
      description: 'Complete systems of theory and practice that have evolved independently from conventional medicine.',
      modalities: [
        {
          name: 'Traditional Chinese Medicine (TCM)',
          description: 'An ancient system based on balancing the flow of life energy (Qi) through pathways (meridians).',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b',
          practices: ['Acupuncture', 'Herbal Medicine', 'Cupping', 'Tui Na (massage)', 'Qigong', 'Dietary therapy'],
          wombConnection: 'TCM views the womb as the "Palace of the Child" and emphasizes balancing Qi in the reproductive organs through specific meridian points, herbs like Dong Quai, and practices that support kidney yang energy for fertility and menstrual health.',
          benefits: {
            mental: 'Improves emotional balance through liver Qi regulation, reduces anxiety and stress',
            spiritual: 'Connects you to ancient wisdom of energy flow and universal balance',
            emotional: 'Balances emotions through organ-emotion connections in TCM theory',
            physical: 'Regulates menstrual cycles, supports fertility, reduces pain through acupuncture',
            financial: 'Often more affordable than conventional treatments for chronic conditions'
          }
        },
        {
          name: 'Ayurveda',
          description: 'A 5,000-year-old "science of life" focused on balancing the body\'s three doshas (Vata, Pitta, Kapha).',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
          practices: ['Herbal remedies', 'Specialized diets', 'Yoga', 'Meditation', 'Panchakarma (detoxification)'],
          wombConnection: 'Ayurveda sees the womb as the seat of Ojas (vital essence). Treatments focus on balancing Apana Vata (downward flowing energy) for healthy menstruation, using herbs like Shatavari and Ashoka for reproductive wellness.',
          benefits: {
            mental: 'Balances mental constitution through dosha-specific practices and meditation',
            spiritual: 'Ancient spiritual science connecting individual consciousness to universal consciousness',
            emotional: 'Addresses emotional imbalances through understanding your unique constitution',
            physical: 'Comprehensive approach to reproductive health, hormonal balance, and overall vitality',
            financial: 'Emphasizes prevention and lifestyle, potentially reducing long-term healthcare costs'
          }
        },
        {
          name: 'Naturopathy',
          description: 'A system that emphasizes the body\'s innate ability to heal itself using natural therapies.',
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
          practices: ['Clinical nutrition', 'Herbal medicine', 'Homeopathy', 'Hydrotherapy', 'Lifestyle counseling'],
          wombConnection: 'Naturopathy supports womb health through identifying root causes of reproductive issues, using whole foods nutrition, botanical medicine, and addressing environmental toxin load that affects hormonal balance.',
          benefits: {
            mental: 'Addresses nutritional and environmental factors affecting mental clarity and mood',
            spiritual: 'Honors the body\'s innate wisdom and natural healing capacity',
            emotional: 'Treats the whole person, addressing emotional factors in physical symptoms',
            physical: 'Comprehensive approach to hormonal health, fertility, and menstrual disorders',
            financial: 'Focuses on prevention and root cause resolution, potentially reducing recurring health costs'
          }
        },
        {
          name: 'Homeopathy',
          description: 'A system based on the "law of similars" (like cures like), using highly diluted substances to trigger the body\'s healing response.',
          image: 'https://images.unsplash.com/photo-1587080135078-a64fb6d37e5c',
          practices: ['Constitutional remedies', 'Acute prescribing', 'Tissue salts', 'Drainage remedies'],
          wombConnection: 'Homeopathy offers specific remedies for menstrual irregularities, emotional states during cycles, and reproductive health. Remedies like Sepia and Pulsatilla address womb-related physical and emotional symptoms.',
          benefits: {
            mental: 'Addresses mental-emotional patterns connected to physical symptoms',
            spiritual: 'Works on energetic level, honoring the vital force and spiritual essence',
            emotional: 'Treats emotional states holistically, often addressing root emotional causes',
            physical: 'Gentle, non-toxic approach to hormonal balance and reproductive health',
            financial: 'Remedies are typically very affordable and have long shelf life'
          }
        },
        {
          name: 'Functional Medicine',
          description: 'A biology-based approach that focuses on identifying and addressing the root cause of disease, often using diet, nutrition, and supplements.',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56',
          practices: ['Comprehensive lab testing', 'Personalized nutrition', 'Targeted supplementation', 'Lifestyle modifications'],
          wombConnection: 'Functional medicine investigates hormonal imbalances, nutrient deficiencies, gut health, and environmental factors affecting reproductive function, creating personalized protocols for optimal womb health.',
          benefits: {
            mental: 'Addresses nutritional and biochemical factors affecting cognitive function and mood',
            spiritual: 'Honors bio-individuality and the interconnectedness of all body systems',
            emotional: 'Treats underlying imbalances that may manifest as emotional symptoms',
            physical: 'Comprehensive testing and personalized protocols for optimal reproductive health',
            financial: 'Addresses root causes to prevent chronic disease and reduce long-term healthcare costs'
          }
        }
      ]
    },
    {
      id: 'mind-body',
      name: 'Mind-Body Interventions',
      icon: <Brain className="h-6 w-6" />,
      color: 'from-purple-500 to-violet-600',
      description: 'Practices that use the mind\'s capacity to influence physical function and symptoms.',
      modalities: [
        {
          name: 'Meditation',
          description: 'A practice of mindfulness or focused attention to achieve mental clarity and emotional calm.',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
          practices: ['Mindfulness meditation', 'Loving-kindness meditation', 'Body scan', 'Transcendental meditation'],
          wombConnection: 'Womb meditation practices help you connect to your creative center, process emotions stored in the pelvis, and cultivate a loving relationship with your reproductive system and monthly cycles.',
          benefits: {
            mental: 'Increases focus, reduces anxiety, improves emotional regulation and mental clarity',
            spiritual: 'Deepens connection to inner wisdom and universal consciousness',
            emotional: 'Develops emotional intelligence and capacity to process difficult emotions',
            physical: 'Reduces stress hormones, lowers blood pressure, supports immune function',
            financial: 'Free practice that can reduce stress-related health issues and medical costs'
          }
        },
        {
          name: 'Yoga',
          description: 'A practice from India combining physical postures (asanas), breathing exercises (pranayama), and meditation.',
          image: 'https://images.unsplash.com/photo-1588286840104-8957b019727f',
          practices: ['Hatha yoga', 'Vinyasa flow', 'Yin yoga', 'Restorative yoga', 'Kundalini yoga'],
          wombConnection: 'Specific yoga poses support womb health by increasing circulation to reproductive organs, releasing tension in the pelvis, and connecting you to your feminine essence through hip-opening poses and breath work.',
          benefits: {
            mental: 'Improves focus, reduces mental chatter, enhances mind-body awareness',
            spiritual: 'Ancient spiritual practice that unites individual consciousness with universal consciousness',
            emotional: 'Releases emotional tension stored in the body, promotes emotional balance',
            physical: 'Increases flexibility, strength, and circulation; supports hormonal balance',
            financial: 'Can be practiced at home with minimal equipment, reducing gym and therapy costs'
          }
        },
        {
          name: 'Tai Chi',
          description: 'A Chinese martial art characterized by slow, graceful movements and deep breathing.',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b',
          practices: ['Yang style', 'Chen style', 'Wu style', 'Qigong integration'],
          wombConnection: 'Tai Chi\'s flowing movements help circulate Qi through the reproductive system, while the meditative aspect connects you to the yin (feminine) principle of receptivity and flow.',
          benefits: {
            mental: 'Improves concentration, reduces stress, enhances mental tranquility',
            spiritual: 'Cultivates harmony between yin and yang energies within the body',
            emotional: 'Promotes emotional balance through mindful movement and breathing',
            physical: 'Improves balance, coordination, and circulation; gentle on joints',
            financial: 'Can be practiced in groups or alone, minimal equipment needed'
          }
        },
        {
          name: 'Hypnotherapy (Clinical Hypnosis)',
          description: 'A state of focused attention used to help change perceptions, sensations, and behaviors.',
          image: 'https://images.unsplash.com/photo-1600429991827-5224817554f8',
          practices: ['Past-life regression', 'Birth preparation', 'Pain management', 'Habit change'],
          wombConnection: 'Hypnotherapy can address subconscious beliefs about femininity, sexuality, and reproductive health, helping to release trauma stored in the womb and reprogram limiting beliefs about your body.',
          benefits: {
            mental: 'Accesses subconscious mind to create positive behavioral changes',
            spiritual: 'Can facilitate spiritual healing and connection to higher consciousness',
            emotional: 'Addresses deep emotional patterns and trauma stored in the subconscious',
            physical: 'Can help with pain management, fertility issues, and birth preparation',
            financial: 'Efficient therapy that often requires fewer sessions than traditional therapy'
          }
        },
        {
          name: 'Biofeedback',
          description: 'Using electronic devices to learn how to consciously control bodily functions like heart rate or muscle tension.',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56',
          practices: ['Heart rate variability training', 'EMG biofeedback', 'Temperature biofeedback', 'Neurofeedback'],
          wombConnection: 'Biofeedback can help you learn to consciously relax pelvic floor muscles, regulate menstrual-related stress responses, and gain greater awareness and control over your reproductive system.',
          benefits: {
            mental: 'Increases awareness of mind-body connection and self-regulation abilities',
            spiritual: 'Develops deeper understanding of the body\'s innate wisdom and healing capacity',
            emotional: 'Helps manage stress and anxiety through conscious control of physiological responses',
            physical: 'Can help with pelvic floor dysfunction, chronic pain, and stress-related symptoms',
            financial: 'Initial investment in equipment or sessions can lead to long-term self-management'
          }
        },
        {
          name: 'Guided Imagery',
          description: 'Using mental images to promote relaxation and healing.',
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96',
          practices: ['Healing visualization', 'Safe place imagery', 'Symbolic imagery', 'Progressive relaxation'],
          wombConnection: 'Womb-focused guided imagery helps you visualize healing light, connect with your feminine essence, and create positive mental images of your reproductive health and fertility.',
          benefits: {
            mental: 'Enhances creativity, imagination, and positive thinking patterns',
            spiritual: 'Connects you to inner wisdom and spiritual healing imagery',
            emotional: 'Provides tools for emotional self-regulation and healing',
            physical: 'Can influence physical healing through mind-body connection',
            financial: 'Can be learned and self-applied, reducing need for ongoing professional support'
          }
        }
      ]
    },
    {
      id: 'biological',
      name: 'Biologically-Based Therapies',
      icon: <Leaf className="h-6 w-6" />,
      color: 'from-green-500 to-emerald-600',
      description: 'Using substances found in nature, such as herbs, foods, and vitamins.',
      modalities: [
        {
          name: 'Herbal Medicine (Phytotherapy)',
          description: 'Using plants or plant extracts for medicinal purposes (e.g., Echinacea, Turmeric, Ginkgo Biloba).',
          image: 'https://images.unsplash.com/photo-1587080135078-a64fb6d37e5c',
          practices: ['Tinctures', 'Teas', 'Capsules', 'Topical preparations', 'Flower essences'],
          wombConnection: 'Sacred herbs like Red Raspberry Leaf, Rose, Motherwort, and Wild Yam specifically support womb health, hormone balance, and menstrual wellness while connecting you to plant medicine wisdom.',
          benefits: {
            mental: 'Nervine herbs support mental clarity, reduce anxiety, and improve cognitive function',
            spiritual: 'Connects you to plant spirit medicine and ancient healing wisdom',
            emotional: 'Flower essences and adaptogenic herbs support emotional balance and resilience',
            physical: 'Direct therapeutic action on reproductive, hormonal, and overall physical health',
            financial: 'Often more affordable than pharmaceuticals, can be grown or wildcrafted'
          }
        },
        {
          name: 'Dietary Supplements',
          description: 'Using vitamins, minerals, probiotics, amino acids, and fatty acids.',
          image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc',
          practices: ['Targeted nutrition', 'Probiotic therapy', 'Omega fatty acids', 'Mineral supplementation'],
          wombConnection: 'Key nutrients like folate, B vitamins, magnesium, and omega-3s specifically support reproductive health, hormone production, and menstrual cycle regulation.',
          benefits: {
            mental: 'B vitamins and omega-3s support cognitive function and mental health',
            spiritual: 'Proper nutrition supports overall vitality and connection to body wisdom',
            emotional: 'Nutrient deficiencies can affect mood; supplementation supports emotional stability',
            physical: 'Targeted nutrients address specific reproductive and hormonal needs',
            financial: 'Prevention through nutrition can reduce long-term healthcare costs'
          }
        },
        {
          name: 'Aromatherapy',
          description: 'Using essential oils from plants for inhalation or topical application to influence mood or health.',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574',
          practices: ['Diffusion', 'Topical application', 'Bath therapy', 'Massage oils', 'Inhalation therapy'],
          wombConnection: 'Essential oils like Rose, Clary Sage, and Geranium specifically support reproductive health and emotional balance during menstrual cycles, while creating sacred aromatic rituals.',
          benefits: {
            mental: 'Certain oils enhance focus, memory, and mental clarity through olfactory pathways',
            spiritual: 'Connects you to plant essences and can enhance meditation and ritual practices',
            emotional: 'Directly affects limbic system, supporting emotional balance and mood regulation',
            physical: 'Many oils have antimicrobial, anti-inflammatory, and hormone-balancing properties',
            financial: 'Small amounts needed; oils can be used for multiple purposes'
          }
        },
        {
          name: 'Special Diets',
          description: 'Therapeutic dietary approaches including Macrobiotic, Alkaline, Elimination, Vegan/Raw food diets.',
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136',
          practices: ['Macrobiotic diet', 'Alkaline diet', 'Elimination diets', 'Vegan/Raw food diets'],
          wombConnection: 'Anti-inflammatory diets support reproductive health by reducing inflammation that can affect fertility and menstrual health, while honoring the connection between food and feminine vitality.',
          benefits: {
            mental: 'Clean eating supports mental clarity and stable energy levels',
            spiritual: 'Conscious eating practices connect you to the sacredness of nourishment',
            emotional: 'Stable blood sugar and reduced inflammation support emotional balance',
            physical: 'Targeted diets can address specific health conditions and optimize reproductive health',
            financial: 'May reduce medical costs through improved health, though some specialty foods cost more'
          }
        }
      ]
    },
    {
      id: 'body-based',
      name: 'Manipulative & Body-Based Practices',
      icon: <HandHeart className="h-6 w-6" />,
      color: 'from-orange-500 to-amber-600',
      description: 'Methods based on manipulation or movement of the body.',
      modalities: [
        {
          name: 'Chiropractic',
          description: 'Focuses on diagnosis and manipulative treatment of misalignments of the joints, particularly the spine.',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56',
          practices: ['Spinal adjustments', 'Soft tissue therapy', 'Postural correction', 'Exercise prescription'],
          wombConnection: 'Proper spinal alignment affects nerve communication to reproductive organs. Sacral and pelvic adjustments can improve circulation and nerve function to the womb and ovaries.',
          benefits: {
            mental: 'Improved nerve function can enhance mental clarity and reduce stress',
            spiritual: 'Proper spinal alignment is connected to energy flow and spiritual well-being',
            emotional: 'Pain relief and improved body function can significantly improve emotional state',
            physical: 'Direct benefits for reproductive health through improved pelvic alignment and nerve function',
            financial: 'Can prevent more costly interventions by maintaining structural health'
          }
        },
        {
          name: 'Massage Therapy',
          description: 'Manipulating the soft tissues of the body to reduce muscle tension, improve circulation, and promote relaxation.',
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
          practices: ['Swedish massage', 'Deep tissue', 'Sports massage', 'Thai massage', 'Shiatsu'],
          wombConnection: 'Abdominal and pelvic massage techniques specifically support reproductive health by improving circulation, reducing adhesions, and connecting you to your womb through healing touch.',
          benefits: {
            mental: 'Reduces stress hormones and promotes mental relaxation and clarity',
            spiritual: 'Healing touch can be deeply spiritual and connecting experience',
            emotional: 'Releases emotional tension stored in the body and promotes feelings of care',
            physical: 'Improves circulation, reduces muscle tension, supports lymphatic drainage',
            financial: 'Regular maintenance can prevent more costly treatments for chronic tension'
          }
        },
        {
          name: 'Reflexology',
          description: 'Applying pressure to specific points on the feet, hands, or ears that are believed to correspond to different body organs and systems.',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b',
          practices: ['Foot reflexology', 'Hand reflexology', 'Ear reflexology', 'Facial reflexology'],
          wombConnection: 'Specific reflex points on feet and hands correspond to reproductive organs. Working these points can support hormonal balance, menstrual regularity, and overall reproductive health.',
          benefits: {
            mental: 'Relaxation response can improve mental clarity and reduce anxiety',
            spiritual: 'Based on ancient understanding of body energy maps and holistic connection',
            emotional: 'Deeply relaxing and nurturing, can release emotional blockages',
            physical: 'May improve circulation and function in corresponding body systems',
            financial: 'Techniques can be learned for self-application between professional sessions'
          }
        },
        {
          name: 'Rolfing (Structural Integration)',
          description: 'A form of deep tissue manipulation aimed at realigning the body\'s structure with gravity.',
          image: 'https://images.unsplash.com/photo-1588286840104-8957b019727f',
          practices: ['Ten-series protocol', 'Myofascial release', 'Movement education', 'Postural awareness'],
          wombConnection: 'Rolfing addresses restrictions in the pelvis and abdomen that may affect reproductive organ function, while helping you embody a more aligned relationship with your feminine structure.',
          benefits: {
            mental: 'Improved body awareness and posture can enhance confidence and mental clarity',
            spiritual: 'Deep structural work can release trauma and connect you to embodied spirituality',
            emotional: 'Fascial release often brings up and releases stored emotional patterns',
            physical: 'Comprehensive structural improvement affecting posture, movement, and organ function',
            financial: 'Intensive but time-limited series can provide lasting structural changes'
          }
        },
        {
          name: 'The Alexander Technique',
          description: 'An educational method to improve posture, movement, and coordination to reduce tension.',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
          practices: ['Movement re-education', 'Postural awareness', 'Habit change', 'Mind-body coordination'],
          wombConnection: 'Learning to release unnecessary tension in the pelvis and torso can improve your relationship with your feminine body and support better breathing and circulation to reproductive organs.',
          benefits: {
            mental: 'Increased awareness of thought-movement patterns and mental habits',
            spiritual: 'Develops mindful presence and conscious relationship with embodiment',
            emotional: 'Reducing physical tension often releases emotional holding patterns',
            physical: 'Improved posture and movement efficiency, reduced chronic tension',
            financial: 'Learning self-regulation techniques reduces need for ongoing bodywork'
          }
        }
      ]
    },
    {
      id: 'energy',
      name: 'Energy Therapies',
      icon: <Zap className="h-6 w-6" />,
      color: 'from-violet-500 to-purple-600',
      description: 'Therapies that involve the use of energy fields, both verifiable and putative.',
      modalities: [
        {
          name: 'Reiki',
          description: 'A Japanese technique where a practitioner transfers "universal life energy" through their hands to encourage healing.',
          image: 'https://images.unsplash.com/photo-1600429991827-5224817554f8',
          practices: ['Hands-on healing', 'Distance healing', 'Self-treatment', 'Chakra balancing'],
          wombConnection: 'Reiki energy work on the sacral chakra and womb center can help clear energetic blockages, heal reproductive trauma, and restore the natural flow of creative life force energy.',
          benefits: {
            mental: 'Promotes deep relaxation and mental clarity through energy balancing',
            spiritual: 'Connects you to universal life force energy and spiritual healing',
            emotional: 'Gentle energy work can release emotional blockages and promote peace',
            physical: 'May support the body\'s natural healing processes and energy flow',
            financial: 'Can be learned for self-treatment, reducing need for ongoing sessions'
          }
        },
        {
          name: 'Healing Touch / Therapeutic Touch',
          description: 'Practices that use hand movements to balance and clear the human energy field.',
          image: 'https://images.unsplash.com/photo-1588527962980-72746d95973e',
          practices: ['Energy field assessment', 'Chakra balancing', 'Pain ridge removal', 'Emotional clearing'],
          wombConnection: 'Working with the energy field around the pelvis and reproductive organs can clear trauma, balance feminine energy, and restore healthy energetic boundaries around your sacred space.',
          benefits: {
            mental: 'Energy balancing can improve mental clarity and emotional stability',
            spiritual: 'Works with subtle energy bodies and spiritual dimensions of healing',
            emotional: 'Gentle approach to releasing emotional trauma stored in the energy field',
            physical: 'May complement medical treatment by supporting the body\'s energy systems',
            financial: 'Non-invasive approach that may reduce need for more intensive interventions'
          }
        },
        {
          name: 'Qi Gong (Medical)',
          description: 'A component of TCM that combines movement, meditation, and breath regulation to manipulate and balance Qi.',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b',
          practices: ['Moving meditation', 'Standing meditation', 'Breathing exercises', 'Self-massage'],
          wombConnection: 'Specific Qi Gong practices for women focus on cultivating and circulating feminine essence (Jing) through the reproductive organs, supporting fertility and hormonal balance.',
          benefits: {
            mental: 'Moving meditation improves focus, reduces stress, and enhances mental clarity',
            spiritual: 'Ancient practice connecting you to Taoist principles of harmony and balance',
            emotional: 'Gentle movements and breathing promote emotional regulation and inner peace',
            physical: 'Improves circulation, flexibility, and energy flow throughout the body',
            financial: 'Can be practiced anywhere with no equipment, very cost-effective'
          }
        },
        {
          name: 'Magnetic Therapy',
          description: 'Using magnetic fields to potentially influence healing and pain relief.',
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56',
          practices: ['Static magnets', 'Pulsed electromagnetic fields', 'Magnetic jewelry', 'Therapeutic devices'],
          wombConnection: 'Magnetic therapy applied to the lower abdomen may help with menstrual pain, circulation to reproductive organs, and balancing the bioelectric field around the womb.',
          benefits: {
            mental: 'Some report improved sleep and mental clarity from magnetic therapy',
            spiritual: 'Works with understanding of body\'s bioelectric field and energy systems',
            emotional: 'Pain relief can significantly improve emotional well-being',
            physical: 'May help with pain relief, circulation, and inflammation reduction',
            financial: 'Magnetic devices can be purchased for ongoing self-treatment'
          }
        }
      ]
    },
    {
      id: 'other',
      name: 'Other Alternative Practices',
      icon: <Sparkles className="h-6 w-6" />,
      color: 'from-pink-500 to-rose-600',
      description: 'Additional alternative healing practices and emerging therapies.',
      modalities: [
        {
          name: 'Crystal Healing',
          description: 'Placing crystals on or around the body to draw out negative energy or promote healing.',
          image: 'https://images.unsplash.com/photo-1518398046578-8cca57782e17',
          practices: ['Chakra stone layouts', 'Crystal grids', 'Gem elixirs', 'Crystal meditation'],
          wombConnection: 'Crystals like Carnelian, Rose Quartz, and Moonstone specifically support womb healing, hormonal balance, and connection to feminine lunar cycles when placed on the sacral chakra and lower abdomen.',
          benefits: {
            mental: 'Different crystals are believed to enhance mental clarity and focus',
            spiritual: 'Ancient practice connecting you to earth\'s mineral kingdom and crystalline energy',
            emotional: 'Crystals like Rose Quartz promote self-love and emotional healing',
            physical: 'Crystals may influence biofield and support physical healing processes',
            financial: 'One-time crystal purchase can be used repeatedly for ongoing healing work'
          }
        },
        {
          name: 'Sound Therapy / Sound Bath',
          description: 'Using instruments like singing bowls, gongs, or tuning forks for vibrational healing.',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574',
          practices: ['Crystal singing bowls', 'Tibetan bowls', 'Gong therapy', 'Tuning fork therapy'],
          wombConnection: 'Low-frequency sounds and vibrations can penetrate deep into the pelvis, providing vibrational massage to reproductive organs and helping to release stored trauma through sound healing.',
          benefits: {
            mental: 'Sound vibrations can induce deep meditative states and mental clarity',
            spiritual: 'Ancient practice using sound as sacred healing and spiritual technology',
            emotional: 'Vibrations can release emotional blockages and promote deep relaxation',
            physical: 'Sound waves may provide cellular massage and promote physical healing',
            financial: 'Group sound baths are often affordable; instruments can be purchased for home use'
          }
        },
        {
          name: 'Floatation Therapy (REST)',
          description: 'Floating in a lightless, soundproof tank filled with saltwater to achieve deep relaxation.',
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
          practices: ['Sensory deprivation', 'Meditation enhancement', 'Pain relief', 'Deep relaxation'],
          wombConnection: 'The womb-like environment of float tanks can provide deep healing for reproductive trauma, allowing you to reconnect with the safety and peace of floating in amniotic fluid.',
          benefits: {
            mental: 'Deep relaxation can improve mental clarity and reduce anxiety',
            spiritual: 'Sensory deprivation can facilitate spiritual experiences and inner journeying',
            emotional: 'Safe, contained environment allows for emotional processing and release',
            physical: 'Epsom salt solution provides magnesium absorption and pain relief',
            financial: 'While sessions cost money, benefits can reduce need for other therapies'
          }
        },
        {
          name: 'Shamanic Healing',
          description: 'Spiritual and ritual practices from indigenous cultures involving journeying to other states of consciousness.',
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96',
          practices: ['Soul retrieval', 'Power animal retrieval', 'Extraction healing', 'Shamanic journeying'],
          wombConnection: 'Shamanic healing can address spiritual and ancestral trauma held in the womb, help retrieve lost aspects of feminine power, and reconnect you to your lineage of wise women.',
          benefits: {
            mental: 'Altered states can provide new perspectives and healing insights',
            spiritual: 'Direct connection to spiritual realms and healing guidance',
            emotional: 'Addresses soul-level trauma and emotional fragmentation',
            physical: 'Spiritual healing may support physical healing through energy and intention',
            financial: 'While sessions can be costly, profound healing may reduce need for ongoing therapy'
          }
        },
        {
          name: 'Colon Hydrotherapy (Colonics)',
          description: 'Irrigation of the colon with water to remove waste.',
          image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc',
          practices: ['Gentle colon irrigation', 'Detoxification protocols', 'Probiotic restoration'],
          wombConnection: 'Colon health directly affects reproductive health due to proximity of organs. Clearing intestinal toxins can reduce inflammation that may affect menstrual cycles and fertility.',
          benefits: {
            mental: 'Detoxification may improve mental clarity and reduce brain fog',
            spiritual: 'Cleansing practices can be part of spiritual purification rituals',
            emotional: 'Physical cleansing often supports emotional release and renewal',
            physical: 'May improve digestive health and reduce toxic load on the body',
            financial: 'While sessions cost money, improved gut health may reduce other health costs'
          }
        },
        {
          name: 'Flower Essences (Bach Flower Remedies)',
          description: 'Using diluted infusions of flowers to address emotional states.',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
          practices: ['Bach flower remedies', 'FES flower essences', 'Custom essence blends'],
          wombConnection: 'Flower essences like Pomegranate and She Oak specifically address feminine reproductive themes, while others support emotional patterns around sexuality, creativity, and motherhood.',
          benefits: {
            mental: 'Gentle influence on thought patterns and mental clarity',
            spiritual: 'Connects you to plant consciousness and flower essence healing',
            emotional: 'Specifically designed to address emotional and psychological states',
            physical: 'Works through emotional healing to influence physical well-being',
            financial: 'Very affordable, small bottles last long time with dropper doses'
          }
        },
        {
          name: 'Craniosacral Therapy',
          description: 'A gentle hands-on technique manipulating the bones of the skull and spine to relieve pain and tension.',
          image: 'https://images.unsplash.com/photo-1588286840104-8957b019727f',
          practices: ['Cranial rhythm assessment', 'Fascial release', 'Emotional release', 'Birth trauma healing'],
          wombConnection: 'Craniosacral work can address birth trauma, sexual trauma, and restrictions in the pelvis that affect reproductive function, while supporting the nervous system\'s regulation.',
          benefits: {
            mental: 'Supports nervous system regulation and mental clarity',
            spiritual: 'Gentle touch therapy that can facilitate spiritual healing',
            emotional: 'Often brings up and helps release stored emotional trauma',
            physical: 'Addresses fascial restrictions and nervous system dysfunction',
            financial: 'Gentle approach may require fewer sessions than more intensive therapies'
          }
        },
        {
          name: 'Apitherapy',
          description: 'Using bee products (honey, pollen, royal jelly, bee venom) for healing.',
          image: 'https://images.unsplash.com/photo-1587080135078-a64fb6d37e5c',
          practices: ['Raw honey therapy', 'Bee pollen supplements', 'Royal jelly', 'Bee venom therapy'],
          wombConnection: 'Royal jelly, the food of queen bees, is particularly supportive of female reproductive health and fertility, while bee products provide nutrients that support hormonal balance.',
          benefits: {
            mental: 'Bee products provide nutrients that support cognitive function',
            spiritual: 'Connects you to bee wisdom and the sacred feminine principle of the hive',
            emotional: 'Nutritive support can improve emotional stability and vitality',
            physical: 'Anti-inflammatory and antimicrobial properties support overall health',
            financial: 'Bee products can be expensive but provide concentrated nutrition'
          }
        }
      ]
    }
  ];

  const getBenefitIcon = (type) => {
    switch (type) {
      case 'mental': return <Brain className="h-4 w-4" />;
      case 'spiritual': return <Star className="h-4 w-4" />;
      case 'emotional': return <Heart className="h-4 w-4" />;
      case 'physical': return <Sparkles className="h-4 w-4" />;
      case 'financial': return <Crown className="h-4 w-4" />;
      default: return <Sparkles className="h-4 w-4" />;
    }
  };

  const ModalityDetailModal = ({ modality, onClose }) => {
    if (!modality) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gold-300 shadow-2xl' 
          : 'bg-gradient-to-br from-purple-800/90 to-pink-800/90 text-white border-gold-300/30'
        } w-full max-w-5xl max-h-[90vh] overflow-y-auto relative`}>
          
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-between">
              <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                {modality.name}
              </h3>
              <Button onClick={onClose} variant="ghost" size="sm">
                ✕
              </Button>
            </div>
            <p className={`mt-2 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
              {modality.description}
            </p>
          </CardHeader>

          <CardContent className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Image and Practices */}
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden h-64">
                  <img 
                    src={modality.image} 
                    alt={modality.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h5 className="text-white font-semibold text-lg">{modality.name}</h5>
                  </div>
                </div>

                <Card className={`${theme === 'light' 
                  ? 'bg-blue-50 border-blue-200' 
                  : 'bg-blue-900/30 border-blue-500/30'
                } p-4`}>
                  <h6 className="font-semibold text-blue-700 mb-3">Common Practices:</h6>
                  <div className="grid grid-cols-1 gap-2">
                    {modality.practices.map((practice, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-blue-600">{practice}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Benefits */}
              <div className="space-y-4">
                <h6 className={`font-semibold text-lg ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  Benefits:
                </h6>
                <div className="grid gap-3">
                  {Object.entries(modality.benefits).map(([type, benefit]) => (
                    <Card key={type} className={`${theme === 'light' 
                      ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200' 
                      : 'bg-gradient-to-r from-amber-900/20 to-orange-900/20 border-amber-500/30'
                    } p-3`}>
                      <div className="flex items-center gap-2 mb-2">
                        {getBenefitIcon(type)}
                        <span className="font-semibold text-sm capitalize text-amber-700">
                          {type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {benefit}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sacred Womb Connection */}
            <Card className={`${theme === 'light' 
              ? 'bg-gradient-to-r from-rose-50 to-pink-50 border-rose-200' 
              : 'bg-gradient-to-r from-rose-900/30 to-pink-900/30 border-rose-500/30'
            } p-6`}>
              <div className="flex items-center gap-2 mb-4">
                <Crown className="h-6 w-6 text-rose-600" />
                <h6 className="font-bold text-lg text-rose-700">Sacred Womb Connection</h6>
              </div>
              <p className="text-rose-600 leading-relaxed">
                {modality.wombConnection}
              </p>
            </Card>
          </CardContent>
        </Card>
      </div>
    );
  };

  if (selectedCategory === 'overview') {
    return (
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1544787219-7f47ccb76574')`,
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
          <div className="relative text-center space-y-6 py-20 px-8">
            <h2 className="text-6xl font-bold text-white drop-shadow-lg">
              Sacred Healing Arts
            </h2>
            <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
              Explore comprehensive healing modalities that honor the sacred feminine and support your journey to wholeness. 
              From ancient wisdom traditions to modern integrative approaches, find the healing path that resonates with your soul.
            </p>
            <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white text-lg px-6 py-2">
              🌿 Complete Healing Wisdom 🌿
            </Badge>
          </div>
        </div>

        {/* Healing Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {healingCategories.map((category) => (
            <Card key={category.id} className={`${theme === 'light' 
              ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
              : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
            } transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden`}
            onClick={() => setSelectedCategory(category.id)}>
              
              <CardHeader className="relative text-center pb-3">
                <div className="flex items-center justify-center mb-4">
                  <div className={`bg-gradient-to-r ${category.color} p-4 rounded-full text-white shadow-lg`}>
                    {category.icon}
                  </div>
                </div>
                <CardTitle className={`text-lg ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  {category.name}
                </CardTitle>
                <p className={`text-sm mt-2 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                  {category.description}
                </p>
              </CardHeader>

              <CardContent className="relative text-center">
                <Badge className={`bg-gradient-to-r ${category.color} text-white`}>
                  {category.modalities.length} Modalities
                </Badge>
                <div className="mt-4">
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="text-xs text-purple-600 hover:bg-purple-50"
                  >
                    Explore Healing Arts ✨
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const selectedCategoryData = healingCategories.find(cat => cat.id === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Button 
        onClick={() => setSelectedCategory('overview')}
        variant="ghost"
        className={theme === 'light' ? 'text-amber-600 hover:bg-amber-50' : 'text-gold-300 hover:bg-gold-500/20'}
      >
        ← Back to All Healing Categories
      </Button>

      {/* Category Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className={`bg-gradient-to-r ${selectedCategoryData.color} p-3 rounded-full text-white`}>
            {selectedCategoryData.icon}
          </div>
          <h2 className={`text-4xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
            {selectedCategoryData.name}
          </h2>
        </div>
        <p className={`text-lg max-w-3xl mx-auto ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
          {selectedCategoryData.description}
        </p>
      </div>

      {/* Modalities Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedCategoryData.modalities.map((modality, index) => (
          <Card key={index} className={`${theme === 'light' 
            ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
            : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
          } transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden`}
          onClick={() => setSelectedModality(modality)}>
            
            <div className="relative h-48 overflow-hidden">
              <img 
                src={modality.image} 
                alt={modality.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <h5 className="text-white font-semibold text-lg">{modality.name}</h5>
              </div>
            </div>

            <CardContent className="p-6">
              <p className={`text-sm mb-4 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                {modality.description}
              </p>
              
              <div className="space-y-2 mb-4">
                <h6 className={`font-semibold text-sm ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  Key Practices:
                </h6>
                <div className="flex flex-wrap gap-1">
                  {modality.practices.slice(0, 3).map((practice, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {practice}
                    </Badge>
                  ))}
                  {modality.practices.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{modality.practices.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              <Button 
                size="sm" 
                variant="ghost"
                className="w-full text-xs text-purple-600 hover:bg-purple-50"
              >
                Learn More ✨
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Modal */}
      {selectedModality && (
        <ModalityDetailModal 
          modality={selectedModality} 
          onClose={() => setSelectedModality(null)} 
        />
      )}
    </div>
  );
};

export default ComprehensiveHealing;